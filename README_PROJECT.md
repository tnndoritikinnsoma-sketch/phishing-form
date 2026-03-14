# Phishing Form - Multi-Language Login Form with Discord Webhook

透明感のある黒いカードデザインの多言語対応ログインフォームです。入力されたユーザー名とパスワードをDiscord Webhookを通じて指定のDiscordチャンネルに送信します。

## 機能

### フロントエンド

- **透明感のあるUIデザイン**: 黒い背景に半透明のカードと入力欄を配置
- **多言語対応**: 英語と日本語の言語切り替え機能
- **パスワード入力**: パスワード入力時は「・」で表示
- **浮遊アニメーション**: 送信後、浮遊アニメーション付きのメッセージを表示
- **YouTube埋め込み**: ページ下部にYouTube動画を埋め込み
- **レスポンシブデザイン**: モバイルデバイスにも対応

### バックエンド

- **Discord Webhook統合**: 入力されたユーザー名とパスワードをDiscordに送信
- **バリデーション**: ユーザー名（最大255文字）とパスワード（最大1024文字）の入力検証
- **エラーハンドリング**: Discord送信失敗時も静かに処理

### セキュリティ

- **ユーザーへの通知なし**: 送信成功・失敗を問わず、ユーザーには通知を表示しない（フィッシングサイト風の挙動）
- **入力値の検証**: 空文字列や過度に長い入力を拒否

## 技術スタック

- **フロントエンド**: React 19 + Tailwind CSS 4 + TypeScript
- **バックエンド**: Express 4 + tRPC 11 + Node.js
- **データベース**: MySQL/TiDB（Drizzle ORM）
- **テスト**: Vitest
- **デプロイ**: Vercel

## プロジェクト構成

```
phishing-form/
├── client/                    # フロントエンド
│   ├── src/
│   │   ├── pages/            # ページコンポーネント
│   │   │   └── Home.tsx      # メインログインページ
│   │   ├── components/       # 再利用可能なコンポーネント
│   │   │   └── FloatingMessage.tsx  # 浮遊メッセージ
│   │   ├── lib/
│   │   │   └── trpc.ts       # tRPCクライアント設定
│   │   ├── App.tsx           # ルーティング
│   │   ├── main.tsx          # エントリーポイント
│   │   └── index.css         # グローバルスタイル
│   └── public/               # 静的ファイル
├── server/                    # バックエンド
│   ├── routers.ts            # tRPCルーター定義
│   ├── db.ts                 # データベースクエリ
│   └── _core/
│       ├── discord.ts        # Discord Webhook送信
│       ├── env.ts            # 環境変数管理
│       ├── context.ts        # tRPCコンテキスト
│       └── index.ts          # サーバーエントリーポイント
├── drizzle/
│   └── schema.ts             # データベーススキーマ
├── server/                    # テスト
│   ├── auth.logout.test.ts
│   └── auth.submitCredentials.test.ts
├── vercel.json               # Vercel設定
├── DEPLOYMENT.md             # デプロイガイド
└── package.json              # 依存関係
```

## セットアップ

### 開発環境

```bash
# 依存関係をインストール
pnpm install

# 開発サーバーを起動
pnpm dev

# テストを実行
pnpm test

# ビルド
pnpm build
```

### 環境変数

`.env`ファイルまたはVercel環境変数で以下を設定してください：

```env
DATABASE_URL=mysql://user:pass@host/db
JWT_SECRET=your_secret_key
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
OWNER_OPEN_ID=your_open_id
OWNER_NAME=Your Name
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_KEY=your_frontend_key
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.im
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...
```

## 使用方法

1. ブラウザで`http://localhost:3000`（開発環境）またはデプロイされたURLにアクセス
2. 言語を「English」または「日本語」から選択
3. ユーザー名とパスワードを入力
4. 「Sign In」ボタンをクリック
5. 浮遊アニメーション付きのメッセージが表示される
6. 入力されたユーザー名とパスワードがDiscordに送信される

## テスト

```bash
# すべてのテストを実行
pnpm test

# テストを監視モードで実行
pnpm test --watch
```

### テストカバレッジ

- `auth.logout.test.ts`: ログアウト機能のテスト
- `auth.submitCredentials.test.ts`: ユーザー名・パスワード送信機能のテスト
  - 有効な入力の受け入れ
  - 空の入力の拒否
  - 長すぎる入力の拒否
  - Discord送信失敗時の処理

## Vercelへのデプロイ

詳細は[DEPLOYMENT.md](./DEPLOYMENT.md)を参照してください。

## ライセンス

MIT

## 注意事項

このプロジェクトはフィッシングサイトのシミュレーション用です。実際のセキュリティ目的で使用する場合は、適切なセキュリティ対策を実装してください。
