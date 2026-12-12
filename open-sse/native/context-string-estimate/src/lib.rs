use napi::bindgen_prelude::Utf16String;
use napi_derive::napi;

#[napi(js_name = "estimateStringChars", catch_unwind)]
pub fn estimate_string_chars(value: Utf16String) -> f64 {
    let mut encoded_chars = 2_u64;
    let mut units = value.iter().copied().peekable();

    while let Some(unit) = units.next() {
        encoded_chars += match unit {
            0x08 | 0x09 | 0x0a | 0x0c | 0x0d | 0x22 | 0x5c => 2,
            0x00..=0x1f => 6,
            0x3000..=0x9fff | 0xac00..=0xd7af | 0xf900..=0xfaff => 4,
            0xd800..=0xdbff => {
                if let Some(low @ 0xdc00..=0xdfff) = units.peek().copied() {
                    let _ = units.next();
                    let code_point = 0x10000
                        + (u32::from(unit - 0xd800) << 10)
                        + u32::from(low - 0xdc00);
                    if (0x20000..=0x2fa1f).contains(&code_point) {
                        5
                    } else {
                        2
                    }
                } else {
                    6
                }
            }
            0xdc00..=0xdfff => 6,
            _ => 1,
        };
    }

    encoded_chars as f64
}
