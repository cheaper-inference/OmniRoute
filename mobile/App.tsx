import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { listModels, OmniRouteError, streamChat } from './src/api';
import { loadSettings, saveSettings } from './src/storage';
import type { ChatMessage, OmniModel } from './src/types';

const colors = {
  background: '#081114',
  surface: '#101D21',
  surfaceRaised: '#15282D',
  border: '#214047',
  text: '#E8F5F3',
  muted: '#8DA8A7',
  accent: '#65E6D4',
  warning: '#F2C879',
  danger: '#FF8E8E',
};

function normalizeUrl(value: string) {
  const trimmed = value.trim().replace(/\/$/, '');
  return trimmed.startsWith('http://') || trimmed.startsWith('https://') ? trimmed : `http://${trimmed}`;
}

export default function App() {
  const [serverUrl, setServerUrl] = useState('http://localhost:20128');
  const [apiKey, setApiKey] = useState('');
  const [models, setModels] = useState<OmniModel[]>([]);
  const [selectedModel, setSelectedModel] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'connected' | 'error'>('idle');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    loadSettings().then((settings) => {
      setServerUrl(settings.serverUrl);
      setApiKey(settings.apiKey);
    });
  }, []);

  const canConnect = useMemo(() => serverUrl.trim().length > 0 && apiKey.trim().length > 0, [serverUrl, apiKey]);

  async function connect() {
    if (!canConnect) {
      setError('Introduza o URL do servidor e a chave OmniRoute.');
      setStatus('error');
      return;
    }
    setStatus('checking');
    setError('');
    try {
      const url = normalizeUrl(serverUrl);
      const found = await listModels(url, apiKey);
      await saveSettings(url, apiKey);
      setServerUrl(url);
      setModels(found);
      setSelectedModel((current) => current || found[0]?.id || '');
      setStatus('connected');
    } catch (cause) {
      setStatus('error');
      setError(cause instanceof OmniRouteError ? cause.message : 'Não foi possível ligar ao OmniRoute.');
    }
  }

  async function sendMessage() {
    const content = draft.trim();
    if (!content || !selectedModel || sending) return;
    const userMessage: ChatMessage = { id: `${Date.now()}-user`, role: 'user', content };
    const assistantMessage: ChatMessage = { id: `${Date.now()}-assistant`, role: 'assistant', content: '' };
    const nextMessages = [...messages, userMessage];
    setMessages([...nextMessages, assistantMessage]);
    setDraft('');
    setSending(true);
    setError('');
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamChat(serverUrl, apiKey, selectedModel, nextMessages, controller.signal, (delta) => {
        setMessages((current) => current.map((item) => item.id === assistantMessage.id ? { ...item, content: item.content + delta } : item));
      });
    } catch (cause) {
      if ((cause as Error).name !== 'AbortError') {
        const message = cause instanceof OmniRouteError ? cause.message : 'O pedido falhou.';
        setError(message);
        setMessages((current) => current.filter((item) => item.id !== assistantMessage.id || item.content.length > 0));
      }
    } finally {
      abortRef.current = null;
      setSending(false);
    }
  }

  function disconnect() {
    abortRef.current?.abort();
    setMessages([]);
    setModels([]);
    setSelectedModel('');
    setStatus('idle');
    setError('');
  }

  const connected = status === 'connected';

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>OMNIROUTE / MOBILE</Text>
            <Text style={styles.title}>AI cockpit</Text>
          </View>
          <View style={styles.statusPill}>
            <View style={[styles.statusDot, { backgroundColor: connected ? colors.accent : status === 'error' ? colors.danger : colors.muted }]} />
            <Text style={styles.statusText}>{connected ? 'ONLINE' : status === 'checking' ? 'A LIGAR' : 'OFFLINE'}</Text>
          </View>
        </View>

        {!connected ? (
          <ScrollView contentContainerStyle={styles.setupContent} keyboardShouldPersistTaps="handled">
            <View style={styles.heroCard}>
              <Text style={styles.heroKicker}>ROUTING GATEWAY</Text>
              <Text style={styles.heroTitle}>Use o seu OmniRoute em qualquer lugar.</Text>
              <Text style={styles.heroBody}>Ligue esta app a um gateway local, a um servidor remoto ou ao OmniRoute em execução no Termux.</Text>
            </View>
            <Text style={styles.sectionLabel}>CONEXÃO DO GATEWAY</Text>
            <TextInput autoCapitalize="none" autoCorrect={false} keyboardType="url" placeholder="https://omniroute.exemplo.com" placeholderTextColor={colors.muted} style={styles.input} value={serverUrl} onChangeText={setServerUrl} />
            <TextInput autoCapitalize="none" autoCorrect={false} secureTextEntry placeholder="Chave OmniRoute (Bearer)" placeholderTextColor={colors.muted} style={styles.input} value={apiKey} onChangeText={setApiKey} />
            <Text style={styles.hint}>A chave é guardada no armazenamento seguro do dispositivo. Para um gateway no mesmo Wi‑Fi, use o IP do computador, por exemplo `http://192.168.1.20:20128`.</Text>
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Pressable style={[styles.primaryButton, status === 'checking' && styles.disabled]} onPress={connect} disabled={status === 'checking'}>
              {status === 'checking' ? <ActivityIndicator color={colors.background} /> : <Text style={styles.primaryText}>Ligar ao gateway</Text>}
            </Pressable>
          </ScrollView>
        ) : (
          <View style={styles.chatArea}>
            <View style={styles.toolbar}>
              <View style={styles.modelWrap}>
                <Text style={styles.toolbarLabel}>MODELO</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.modelList}>
                  {models.slice(0, 30).map((model) => <Pressable key={model.id} onPress={() => setSelectedModel(model.id)} style={[styles.modelChip, selectedModel === model.id && styles.modelChipActive]}><Text style={[styles.modelText, selectedModel === model.id && styles.modelTextActive]}>{model.id}</Text></Pressable>)}
                </ScrollView>
              </View>
              <Pressable onPress={disconnect} style={styles.disconnect}><Text style={styles.disconnectText}>SAIR</Text></Pressable>
            </View>
            <FlatList data={messages} keyExtractor={(item) => item.id} contentContainerStyle={styles.messageList} ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyTitle}>Pronto para rotear.</Text><Text style={styles.emptyBody}>Escolha um modelo e envie a primeira mensagem.</Text></View>} renderItem={({ item }) => <View style={[styles.message, item.role === 'user' ? styles.userMessage : styles.assistantMessage]}><Text style={styles.messageRole}>{item.role === 'user' ? 'VOCÊ' : 'OMNIROUTE'}</Text><Text style={styles.messageText}>{item.content || '…'}</Text></View>} />
            {error ? <Text style={styles.errorInline}>{error}</Text> : null}
            <View style={styles.composer}>
              <TextInput multiline editable={!sending} placeholder={selectedModel ? 'Escreva uma mensagem…' : 'Escolha um modelo…'} placeholderTextColor={colors.muted} style={styles.composerInput} value={draft} onChangeText={setDraft} onSubmitEditing={sendMessage} />
              <Pressable onPress={sending ? () => abortRef.current?.abort() : sendMessage} style={[styles.sendButton, (!draft.trim() && !sending) && styles.disabled]} disabled={!sending && (!draft.trim() || !selectedModel)}><Text style={styles.sendText}>{sending ? 'PARAR' : 'ENVIAR'}</Text></Pressable>
            </View>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, paddingHorizontal: 18 },
  header: { paddingTop: 16, paddingBottom: 22, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  eyebrow: { color: colors.accent, fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }), fontSize: 11, letterSpacing: 1.3 },
  title: { color: colors.text, fontSize: 30, fontWeight: '800', marginTop: 5, letterSpacing: -1 },
  statusPill: { borderWidth: 1, borderColor: colors.border, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 5 },
  statusText: { color: colors.muted, fontSize: 10, fontWeight: '700', letterSpacing: 0.7 },
  setupContent: { paddingBottom: 32 },
  heroCard: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 18, padding: 20, marginBottom: 26 },
  heroKicker: { color: colors.warning, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginBottom: 12 },
  heroTitle: { color: colors.text, fontSize: 25, lineHeight: 31, fontWeight: '800', letterSpacing: -0.5 },
  heroBody: { color: colors.muted, fontSize: 15, lineHeight: 22, marginTop: 12 },
  sectionLabel: { color: colors.muted, fontSize: 11, fontWeight: '800', letterSpacing: 1.1, marginBottom: 10 },
  input: { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border, borderWidth: 1, borderRadius: 12, paddingHorizontal: 15, paddingVertical: 14, fontSize: 15, marginBottom: 10 },
  hint: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 2, marginBottom: 20 },
  error: { color: colors.danger, fontSize: 13, lineHeight: 19, marginBottom: 14 },
  primaryButton: { backgroundColor: colors.accent, minHeight: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: colors.background, fontSize: 14, fontWeight: '900', letterSpacing: 0.5 },
  disabled: { opacity: 0.45 },
  chatArea: { flex: 1 },
  toolbar: { borderBottomColor: colors.border, borderBottomWidth: 1, paddingBottom: 10, flexDirection: 'row', alignItems: 'flex-end' },
  modelWrap: { flex: 1 },
  toolbarLabel: { color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 7 },
  modelList: { gap: 7, paddingRight: 10 },
  modelChip: { borderColor: colors.border, borderWidth: 1, borderRadius: 9, paddingHorizontal: 10, paddingVertical: 7, maxWidth: 180 },
  modelChipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  modelText: { color: colors.muted, fontSize: 11 },
  modelTextActive: { color: colors.background, fontWeight: '800' },
  disconnect: { padding: 7 },
  disconnectText: { color: colors.warning, fontSize: 10, fontWeight: '800' },
  messageList: { paddingVertical: 16, gap: 12, flexGrow: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  emptyTitle: { color: colors.text, fontSize: 20, fontWeight: '700' },
  emptyBody: { color: colors.muted, fontSize: 14, marginTop: 7 },
  message: { maxWidth: '88%', borderRadius: 15, padding: 14 },
  userMessage: { alignSelf: 'flex-end', backgroundColor: colors.surfaceRaised, borderBottomRightRadius: 4 },
  assistantMessage: { alignSelf: 'flex-start', backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderBottomLeftRadius: 4 },
  messageRole: { color: colors.accent, fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 6 },
  messageText: { color: colors.text, fontSize: 15, lineHeight: 22 },
  errorInline: { color: colors.danger, fontSize: 12, paddingBottom: 8 },
  composer: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingVertical: 10, borderTopColor: colors.border, borderTopWidth: 1 },
  composerInput: { flex: 1, maxHeight: 110, minHeight: 48, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 12, color: colors.text, paddingHorizontal: 13, paddingVertical: 12, fontSize: 15 },
  sendButton: { minHeight: 48, paddingHorizontal: 13, borderRadius: 12, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center' },
  sendText: { color: colors.background, fontSize: 11, fontWeight: '900', letterSpacing: 0.5 },
});
