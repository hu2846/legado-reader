# 安全说明

- 本扩展不收集、不上传任何用户数据，所有页面解析与存储均在浏览器本地完成。
- 如发现安全问题，请通过 GitHub Issues（避免在公开 issue 中粘贴敏感信息，可先只描述问题范围）联系维护者。
- 请勿公开 `release/keys/legado-reader.pem`。该私钥用于给 CRX 包签名并决定扩展 ID；泄露后他人可能冒用同一扩展 ID 发布包。
- 仓库不包含私钥（已通过 `.gitignore` 排除 `release/keys/`）。
