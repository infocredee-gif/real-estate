# CLAUDE.md

このファイルは、このリポジトリで作業する際の Claude Code (claude.ai/code) 向けガイダンスです。

## プロジェクト概要

Supabase の認証機能を備えた不動産管理 Web アプリケーション。
メールアドレス+パスワードによる会員登録・ログイン、ログイン後の物件一覧表示を行う。

## 技術スタック

- React
- Vite
- React Router(画面遷移)
- Supabase(認証・データベース)

## 環境変数

Supabase の Project URL・Publishable key は `.env` で管理し、`.gitignore` で Git 管理対象外にする。
`.env.example` にキー名のみのひな形を用意しているので、新規環境構築時はこれをコピーして値を設定する。

## デプロイ情報

- 本番URL: https://real-estate-git-main-infocredee.vercel.app
- Supabaseプロジェクト名: infocredee-gif's Project

## コーディング規約

- コメントは日本語で書く
- 変数名は英語のキャメルケース(例: `userName`)を使う

## Git 運用ルール

- **コードを変更するたびに GitHub へプッシュする**
  ファイルの変更・追加・削除を行った後は、都度コミットを作成し、GitHub リモートリポジトリへプッシュする。
  変更を溜め込まず、こまめにコミット・プッシュを行うこと。
- コミットメッセージは変更内容が分かるように簡潔に書く。

## 返答ルール

- 返答は必ず日本語で行う
