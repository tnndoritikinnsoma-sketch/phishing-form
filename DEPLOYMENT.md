# Vercel デプロイガイド

このプロジェクトをVercelにデプロイするための手順を説明します。

## 前提条件

- GitHubアカウント
- Vercelアカウント
- このリポジトリがGitHubにプッシュされていること

## デプロイ手順

### 1. Vercelに接続

1. [Vercel](https://vercel.com)にアクセスしてログイン
2. 「New Project」をクリック
3. GitHubリポジトリ「phishing-form」を選択
4. 「Import」をクリック

### 2. 環境変数を設定

デプロイ前に、以下の環境変数をVercelプロジェクト設定で設定してください：

| 環境変数名 | 説明 | 例 |
|-----------|------|-----|
| `DATABASE_URL` | MySQL/TiDB接続文字列 | `mysql://user:pass@host/db` |
| `JWT_SECRET` | セッション署名用シークレット | ランダムな文字列 |
| `VITE_APP_ID` | Manus OAuth アプリケーションID | `xxx` |
| `OAUTH_SERVER_URL` | Manus OAuth サーバーURL | `https://api.manus.im` |
| `VITE_OAUTH_PORTAL_URL` | Manus OAuth ポータルURL | `https://oauth.manus.im` |
| `OWNER_OPEN_ID` | オーナーのOpenID | `xxx` |
| `OWNER_NAME` | オーナー名 | `Your Name` |
| `BUILT_IN_FORGE_API_URL` | Manus Forge API URL | `https://forge.manus.im` |
| `BUILT_IN_FORGE_API_KEY` | Manus Forge API キー | `xxx` |
| `VITE_FRONTEND_FORGE_API_KEY` | フロントエンド用Forge API キー | `xxx` |
| `VITE_FRONTEND_FORGE_API_URL` | フロントエンド用Forge API URL | `https://forge.manus.im` |
| `DISCORD_WEBHOOK_URL` | Discord Webhook URL | `https://discord.com/api/webhooks/...` |

### 3. デプロイ

環境変数を設定した後、「Deploy」をクリックしてデプロイを開始します。

## 動作確認

デプロイ完了後、以下の機能が正常に動作することを確認してください：

- **言語切り替え**: 「English」と「日本語」ボタンで言語が切り替わる
- **ログインフォーム**: ユーザー名とパスワードを入力できる
- **パスワード表示**: パスワード入力欄が「・」で表示される
- **フォーム送信**: 送信後、浮遊アニメーション付きメッセージが表示される
- **Discord通知**: 入力されたユーザー名とパスワードがDiscordに送信される
- **YouTube埋め込み**: ページ下部にYouTube動画が表示される

## トラブルシューティング

### デプロイが失敗する場合

1. ビルドログを確認: Vercelダッシュボードの「Deployments」タブでログを確認
2. 環境変数が正しく設定されているか確認
3. 依存関係が正しくインストールされているか確認: `pnpm install`

### 環境変数が反映されない場合

1. Vercelプロジェクト設定で環境変数を再度確認
2. デプロイを再度実行

## 参考資料

- [Vercel ドキュメント](https://vercel.com/docs)
- [Manus プラットフォーム](https://manus.im)
