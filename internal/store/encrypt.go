package store

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"strings"
)

// ErrCredentialEncryptFailed indicates that field encryption failed when
// STORAGE_ENCRYPTION_KEY is configured.
var ErrCredentialEncryptFailed = errors.New("store: credential encryption failed")

// LooksEncrypted reports whether value carries the enc:v1: ciphertext prefix.
func LooksEncrypted(value string) bool {
	return strings.HasPrefix(value, encryptedPrefix)
}

// IsEncryptionEnabled reports whether STORAGE_ENCRYPTION_KEY is configured
// in the environment or .env fallback.
func IsEncryptionEnabled() bool {
	return IsEncryptionEnabledWithDataDir("")
}

// IsEncryptionEnabledWithDataDir reports whether STORAGE_ENCRYPTION_KEY is
// configured, checking dataDir/.env before cwd/.env when env is unset.
func IsEncryptionEnabledWithDataDir(dataDir string) bool {
	activeSecret, _ := resolveStorageEncryptionSecrets(dataDir)
	return strings.TrimSpace(activeSecret) != ""
}

// EncryptField encrypts plaintext into `enc:v1:<iv_hex>:<ct_hex>:<tag_hex>`
// using STORAGE_ENCRYPTION_KEY (with .env fallback) and the static scrypt salt
// "omniroute-field-encryption-v1" matching src/lib/db/encryption.ts.
// When STORAGE_ENCRYPTION_KEY is unset/empty, it returns plaintext unchanged.
func EncryptField(plaintext string) (string, error) {
	return EncryptFieldWithDataDir(plaintext, "")
}

// EncryptFieldWithDataDir behaves like EncryptField, searching dataDir/.env
// before cwd/.env when STORAGE_ENCRYPTION_KEY is not set in the environment.
func EncryptFieldWithDataDir(plaintext, dataDir string) (string, error) {
	if plaintext == "" {
		return plaintext, nil
	}
	activeSecret, _ := resolveStorageEncryptionSecrets(dataDir)
	if strings.TrimSpace(activeSecret) == "" {
		return plaintext, nil
	}
	if LooksEncrypted(plaintext) {
		return plaintext, nil
	}
	return EncryptFieldWithSecret(plaintext, activeSecret)
}

// EncryptFieldWithSecret encrypts plaintext into `enc:v1:...` using an explicit
// secret and the static scrypt salt. Fails closed if secret is empty or
// encryption fails.
func EncryptFieldWithSecret(plaintext, secret string) (string, error) {
	if plaintext == "" {
		return plaintext, nil
	}
	if strings.TrimSpace(secret) == "" {
		return "", fmt.Errorf("%w: empty encryption secret", ErrCredentialEncryptFailed)
	}
	if LooksEncrypted(plaintext) {
		return plaintext, nil
	}

	keys, err := getDerivedKeys(secret)
	if err != nil {
		return "", fmt.Errorf("%w: %w", ErrCredentialEncryptFailed, err)
	}

	block, err := aes.NewCipher(keys.static[:])
	if err != nil {
		return "", fmt.Errorf("%w: new cipher: %w", ErrCredentialEncryptFailed, err)
	}
	aead, err := cipher.NewGCMWithNonceSize(block, aesGCMIVLen)
	if err != nil {
		return "", fmt.Errorf("%w: new gcm: %w", ErrCredentialEncryptFailed, err)
	}

	iv := make([]byte, aesGCMIVLen)
	if _, err := io.ReadFull(rand.Reader, iv); err != nil {
		return "", fmt.Errorf("%w: generate iv: %w", ErrCredentialEncryptFailed, err)
	}

	sealed := aead.Seal(nil, iv, []byte(plaintext), nil)
	if len(sealed) < aesGCMTagLen {
		return "", fmt.Errorf("%w: unexpected sealed length", ErrCredentialEncryptFailed)
	}
	ct := sealed[:len(sealed)-aesGCMTagLen]
	tag := sealed[len(sealed)-aesGCMTagLen:]

	out := encryptedPrefix + hex.EncodeToString(iv) + ":" + hex.EncodeToString(ct) + ":" + hex.EncodeToString(tag)
	if !LooksEncrypted(out) {
		return "", fmt.Errorf("%w: output missing encrypted prefix", ErrCredentialEncryptFailed)
	}
	return out, nil
}
