# Changelog

## [1.8.6](https://github.com/niart120/5genSearch-web/compare/v1.8.5...v1.8.6) (2026-12-07)


### Miscellaneous Chores

* **deps:** pnpmを11.29.0に更新 ([8484a2c](https://github.com/niart120/5genSearch-web/commit/8484a2c44db62b07e144556e056da84f648b64ed))
* **deps:** pnpmを11.29.0に更新 ([90ab733](https://github.com/niart120/5genSearch-web/commit/90ab73392813e795235587a9137015b6cd410590))

## [1.8.5](https://github.com/niart120/5genSearch-web/compare/v1.8.4...v1.8.5) (2026-11-23)


### Bug Fixes

* **rng:** 野生ポケモンのレベル計算を剰余式に修正 ([#196](https://github.com/niart120/5genSearch-web/issues/196)) ([a577c54](https://github.com/niart120/5genSearch-web/commit/a577c54ac9b13e84a9a88833e241094c76699784))

## [1.8.4](https://github.com/niart120/5genSearch-web/compare/v1.8.3...v1.8.4) (2026-11-16)


### Bug Fixes

* **seed:** 午後のDSi初期Seed生成を修正 ([#194](https://github.com/niart120/5genSearch-web/issues/194)) ([b053add](https://github.com/niart120/5genSearch-web/commit/b053add9f8a92276ac3600d33263bd7ec37c5ec5))

## [1.8.3](https://github.com/niart120/5genSearch-web/compare/v1.8.2...v1.8.3) (2026-09-22)


### Bug Fixes

* 上位条件変更時の選択整合と警告文言を改善する ([#192](https://github.com/niart120/5genSearch-web/issues/192)) ([e4812cc](https://github.com/niart120/5genSearch-web/commit/e4812ccdd12b76174728fe28c409b6e2c0bbfceb))

## [1.8.2](https://github.com/niart120/5genSearch-web/compare/v1.8.1...v1.8.2) (2026-09-21)


### Bug Fixes

* **forms:** 範囲入力と検索条件の不一致を修正 ([#190](https://github.com/niart120/5genSearch-web/issues/190)) ([3f77405](https://github.com/niart120/5genSearch-web/commit/3f7740521798ce19f14c3e4419edf55f8ab4821c))

## [1.8.1](https://github.com/niart120/5genSearch-web/compare/v1.8.0...v1.8.1) (2026-09-20)


### Performance Improvements

* **worker:** 日時検索のバッチ上限を調整 ([cc0d7f1](https://github.com/niart120/5genSearch-web/commit/cc0d7f1569bf680226a5178031230ff1fa10ecbf))

## [1.8.0](https://github.com/niart120/5genSearch-web/compare/v1.7.0...v1.8.0) (2026-09-10)


### Features

* **wondercard:** 結果件数の見積もりにフィルター通過率を反映 ([#184](https://github.com/niart120/5genSearch-web/issues/184)) ([93ea15c](https://github.com/niart120/5genSearch-web/commit/93ea15c271a86e11283b9e44a0620df7d17d7ea9))

## [1.7.0](https://github.com/niart120/5genSearch-web/compare/v1.6.0...v1.7.0) (2026-09-10)


### Features

* **wondercards:** 配布カードの収集と言語別カタログを追加 ([#181](https://github.com/niart120/5genSearch-web/issues/181)) ([7126d86](https://github.com/niart120/5genSearch-web/commit/7126d8618afb7837731c6c2c0c3a05f6626804eb))
* **wondercard:** 配達員のカード定義とCPU一覧・日時検索を接続 ([#180](https://github.com/niart120/5genSearch-web/issues/180)) ([3a44c45](https://github.com/niart120/5genSearch-web/commit/3a44c45e50164dfb3a8c13256d1ced2509166522))
* **wondercard:** 配達員の一個体生成を実装 ([#178](https://github.com/niart120/5genSearch-web/issues/178)) ([e1cfc69](https://github.com/niart120/5genSearch-web/commit/e1cfc69129c9337c4003d0dd4bb0b3bec8ddcd5b))
* **wondercard:** 配達員の日時検索と個体生成画面を追加 ([#182](https://github.com/niart120/5genSearch-web/issues/182)) ([e998316](https://github.com/niart120/5genSearch-web/commit/e998316c861a70b0f2bfacb28584cc20b5a51790))


### Bug Fixes

* **test:** 依存走査でWASMの別名解決が失敗する問題を修正 ([#183](https://github.com/niart120/5genSearch-web/issues/183)) ([1334a84](https://github.com/niart120/5genSearch-web/commit/1334a84751a9b92d8f85c0e3cce7966f98ebf9e1))

## [1.6.0](https://github.com/niart120/5genSearch-web/compare/v1.5.4...v1.6.0) (2026-09-06)


### Features

* **filters:** 対象別フィルター表示と範囲条件の切り替えを追加 ([#175](https://github.com/niart120/5genSearch-web/issues/175)) ([664c918](https://github.com/niart120/5genSearch-web/commit/664c918dac6b8844f089929a4fbfffe74284161c))
* **generator:** 非依存条件を先に判定して個体値計算を遅延する ([#169](https://github.com/niart120/5genSearch-web/issues/169)) ([768ced1](https://github.com/niart120/5genSearch-web/commit/768ced130b4c097ad29b4e429b13daaad0613afd))
* **search:** 個体値非依存条件から起動日時と消費位置を検索する ([#171](https://github.com/niart120/5genSearch-web/issues/171)) ([c6cc85c](https://github.com/niart120/5genSearch-web/commit/c6cc85c7a4270e65b094adce1ab511ab86ccfa5b))
* **ui:** 検索画面の文言と消費数範囲を統一して説明を追加 ([f58da4d](https://github.com/niart120/5genSearch-web/commit/f58da4d592e24b388d58369c4f34f266ccf3f271))


### Bug Fixes

* **pokemon-search:** 検索UIの文言と起動条件の表示を統一 ([#174](https://github.com/niart120/5genSearch-web/issues/174)) ([0434199](https://github.com/niart120/5genSearch-web/commit/0434199922e8dcb20b0bc564ab795f6909b8ab08))


### Code Refactoring

* **search:** 日時探索空間を共通化 ([#173](https://github.com/niart120/5genSearch-web/issues/173)) ([800f575](https://github.com/niart120/5genSearch-web/commit/800f5755c27275a6f111aea32f78026a40d17e58))

## [1.5.4](https://github.com/niart120/5genSearch-web/compare/v1.5.3...v1.5.4) (2026-08-30)


### Bug Fixes

* **data:** ブラック・ホワイトの固定シンボルにビクティニを追加 ([835f71a](https://github.com/niart120/5genSearch-web/commit/835f71a1929ecbdd7567e489e7ae5a3e5c0df870))

## [1.5.3](https://github.com/niart120/5genSearch-web/compare/v1.5.2...v1.5.3) (2026-08-29)


### Bug Fixes

* **results:** 生成個体の表示境界を統一 ([aa3070a](https://github.com/niart120/5genSearch-web/commit/aa3070a68a738261dfd89ee248aef7aabececbe7))

## [1.5.2](https://github.com/niart120/5genSearch-web/compare/v1.5.1...v1.5.2) (2026-08-12)


### Bug Fixes

* **generation:** 徘徊ポケモンの性格値生成を修正 ([1897b7f](https://github.com/niart120/5genSearch-web/commit/1897b7f8ac2e0290d7b69ab14ba7c7475882178a))

## [1.5.1](https://github.com/niart120/5genSearch-web/compare/v1.5.0...v1.5.1) (2026-07-26)


### Bug Fixes

* 機能タブ切替後も入力状態を保持する ([ada5416](https://github.com/niart120/5genSearch-web/commit/ada54168b1320f4d2bd74cc099b54d3b98c96170))

## [1.5.0](https://github.com/niart120/5genSearch-web/compare/v1.4.1...v1.5.0) (2026-07-26)


### Features

* **pokemon-list:** 特殊エンカウント発生を表示・絞り込む ([dedbe97](https://github.com/niart120/5genSearch-web/commit/dedbe976f1375a90565f45cb4229098ef4e2fbb9))


### Bug Fixes

* **form:** 最新条件から検索要求を確定する ([46b423c](https://github.com/niart120/5genSearch-web/commit/46b423c2f31cfefc3e2a1109d831c560cc1ac1ca))
* **worker:** 検索セッション間の応答を分離する ([c64f033](https://github.com/niart120/5genSearch-web/commit/c64f03364e2b06057af5dc102b7be81d2476cbc9))

## [1.4.1](https://github.com/niart120/5genSearch-web/compare/v1.4.0...v1.4.1) (2026-07-03)


### Bug Fixes

* **data:** 第5世代種族マスタをPokeAPI差分で再生成 ([097a336](https://github.com/niart120/5genSearch-web/commit/097a336f532ad4f8954b8c908d65b3028a954316))
* **needle:** レポート針の消費位置を統一 ([378443d](https://github.com/niart120/5genSearch-web/commit/378443d17491e2f5d7210d2b6b7ea059970251dd))

## [1.4.0](https://github.com/niart120/5genSearch-web/compare/v1.3.6...v1.4.0) (2026-06-12)


### Features

* **about:** 保存データ初期化を追加 ([1d238db](https://github.com/niart120/5genSearch-web/commit/1d238db3c1b256957149947b4fdbd1d54cf20ef2))


### Bug Fixes

* **ds-config:** timer0自動トグルの再同期不具合を修正 ([dcf3b5d](https://github.com/niart120/5genSearch-web/commit/dcf3b5ddeb20bdba7b20712978608b836a872381))

## [1.3.6](https://github.com/niart120/5genSearch-web/compare/v1.3.5...v1.3.6) (2026-06-05)


### Bug Fixes

* **state:** 派生値と転写値の解決タイミングを修正 ([c7d1c1a](https://github.com/niart120/5genSearch-web/commit/c7d1c1a03e1dfc975ca989b3000c422cb1542064))


### Miscellaneous Chores

* codex 向けエージェント設定に移行 ([5d48766](https://github.com/niart120/5genSearch-web/commit/5d4876693dcb9ee734138c2f5795dba847027145))
* pnpmローカルストアをignoreに追加 ([5d0e88f](https://github.com/niart120/5genSearch-web/commit/5d0e88fb88b69b03428b0dbc7b6074e07ff65a23))

## [1.3.5](https://github.com/niart120/5genSearch-web/compare/v1.3.4...v1.3.5) (2026-05-24)


### Bug Fixes

* タマゴ遺伝スロットの乱数消費を修正 ([1222639](https://github.com/niart120/5genSearch-web/commit/12226396a412eaeed89b4948e82651dc629a1962))


### Tests

* macアドレス入力のフォーカス移動を検証 ([defe4d9](https://github.com/niart120/5genSearch-web/commit/defe4d9f808c3312d4a1e015b5e87b273df0becd))

## [1.3.4](https://github.com/niart120/5genSearch-web/compare/v1.3.3...v1.3.4) (2026-05-24)


### Bug Fixes

* かわらずのいし性格遺伝判定を修正 ([aac9925](https://github.com/niart120/5genSearch-web/commit/aac99250a55473e8251f3c3b2d5abd7e6e0c971e))


### Miscellaneous Chores

* **ci:** github actionsのmajor更新 ([0a3ff24](https://github.com/niart120/5genSearch-web/commit/0a3ff24a4b9e04cdd8d242d6452dbd290296c57d))
* **ci:** github actionsのmajor更新 ([0a3ff24](https://github.com/niart120/5genSearch-web/commit/0a3ff24a4b9e04cdd8d242d6452dbd290296c57d))
* **ci:** github actionsのmajor更新 ([ed75a59](https://github.com/niart120/5genSearch-web/commit/ed75a59cb8f755e00300bc49f2021a20c7ad6356))

## [1.3.3](https://github.com/niart120/5genSearch-web/compare/v1.3.2...v1.3.3) (2026-04-29)


### Bug Fixes

* **wasm:** 3DS×BW2 の初期 Seed frame を 8 に補正 ([#133](https://github.com/niart120/5genSearch-web/issues/133)) ([6b4ed70](https://github.com/niart120/5genSearch-web/commit/6b4ed709358ddc0a5ef86b19b581284eb37c1727))


### Code Refactoring

* **wasm:** hardware enum リネームと dsi×bw2 frame 値補正 ([#135](https://github.com/niart120/5genSearch-web/issues/135)) ([48949c9](https://github.com/niart120/5genSearch-web/commit/48949c9afdf9a94014ae4a3ab926923542c940e6))


### Continuous Integration

* **release:** release-please 設定ファイルを参照する ([8c6cfd2](https://github.com/niart120/5genSearch-web/commit/8c6cfd2feb138ee21ca308c7d19d6bdd4dc76d2b))
* ツールチェイン更新とキャッシュ管理改善 ([733e159](https://github.com/niart120/5genSearch-web/commit/733e159af59af3fd7b18cbe3d1cbc8d7f8c8cedb))


### Tests

* **wasm:** gpu 全探索テストを ignore 化 ([#136](https://github.com/niart120/5genSearch-web/issues/136)) ([f28ca89](https://github.com/niart120/5genSearch-web/commit/f28ca89afbe0beb0f1a09ba77cafea021986bd5e))


### Miscellaneous Chores

* ESLint/Prettier から oxlint/oxfmt へ移行 ([#132](https://github.com/niart120/5genSearch-web/issues/132)) ([30d38ce](https://github.com/niart120/5genSearch-web/commit/30d38cebeb528cd2d77facbfe1fed6b8e88760a4))
* **release:** changelog section 設定を追加 ([9cf14c1](https://github.com/niart120/5genSearch-web/commit/9cf14c168cad1f81ae45e09b241854bc27f73b66))

## [1.3.2](https://github.com/niart120/5genSearch-web/compare/v1.3.1...v1.3.2) (2026-04-12)


### Bug Fixes

* テンプレート選択ダイアログの Target Seeds 表記を修正 ([#130](https://github.com/niart120/5genSearch-web/issues/130)) ([58525f9](https://github.com/niart120/5genSearch-web/commit/58525f961fbfab81f7218ff43cd75e4e88cc3ab9))

## [1.3.1](https://github.com/niart120/5genSearch-web/compare/v1.3.0...v1.3.1) (2026-04-12)


### Bug Fixes

* 起動時刻検索の見出しを Initial Seed から MT Seed に変更 ([#128](https://github.com/niart120/5genSearch-web/issues/128)) ([d85e7dd](https://github.com/niart120/5genSearch-web/commit/d85e7dd449969b38a809155bd34d89b13e1a4a00))

## [1.3.0](https://github.com/niart120/5genSearch-web/compare/v1.2.2...v1.3.0) (2026-04-09)


### Features

* a抜け5V / c抜け5V 初期seedテンプレートを追加 ([#124](https://github.com/niart120/5genSearch-web/issues/124)) ([22bce9a](https://github.com/niart120/5genSearch-web/commit/22bce9a97b2a70da7e67e1d5141e46de393ed599))

## [1.2.2](https://github.com/niart120/5genSearch-web/compare/v1.2.1...v1.2.2) (2026-03-21)


### Bug Fixes

* **doc:** correct formatting of seed value in TID calculation table ([bcefd4e](https://github.com/niart120/5genSearch-web/commit/bcefd4e0a204cff8e71f87cc9a749dda0bc36772))
* **wasm:** bw1 NewGame NoSave のオフセット計算を仮説B (Rand(1)+PT(3)+Rand(2)) に修正 ([#123](https://github.com/niart120/5genSearch-web/issues/123)) ([d41d8ec](https://github.com/niart120/5genSearch-web/commit/d41d8ecfb49ffafcffda8bea3448e8b468cae716))

## [1.2.1](https://github.com/niart120/5genSearch-web/compare/v1.2.0...v1.2.1) (2026-03-20)


### Bug Fixes

* gpu vs cpu mtseed datetime search の比較テスト追加 ([#119](https://github.com/niart120/5genSearch-web/issues/119)) ([ea7d132](https://github.com/niart120/5genSearch-web/commit/ea7d132e4a156aa0057382ee37fef8d7ba8a5d1b))
* **wasm:** bw1 NewGame NoSave のオフセット計算を修正 ([#121](https://github.com/niart120/5genSearch-web/issues/121)) ([ec53ec2](https://github.com/niart120/5genSearch-web/commit/ec53ec25b16ea1c56724569f6781a21acb329b46))

## [1.2.0](https://github.com/niart120/5genSearch-web/compare/v1.1.0...v1.2.0) (2026-03-11)


### Features

* **tid-adjust:** key・base seed カラムをテーブルとエクスポートに追加 ([#117](https://github.com/niart120/5genSearch-web/issues/117)) ([577e86b](https://github.com/niart120/5genSearch-web/commit/577e86bbfcf09ed6689b8de04ef54e331f08425c))

## [1.1.0](https://github.com/niart120/5genSearch-web/compare/v1.0.1...v1.1.0) (2026-02-24)


### Features

* **pokemon-list:** フィルタフォームにレベル範囲・持ち物・エンカウント結果UIを統合 ([#116](https://github.com/niart120/5genSearch-web/issues/116)) ([6553806](https://github.com/niart120/5genSearch-web/commit/6553806438c4bc41de6af21d7eb32bc0125ab8f5))
* 個体生成の並列化 (local_098) ([#114](https://github.com/niart120/5genSearch-web/issues/114)) ([9a943a9](https://github.com/niart120/5genSearch-web/commit/9a943a9d337047dd0554986e47e33954de3d1bf3))

## [1.0.1](https://github.com/niart120/5genSearch-web/compare/v1.0.0...v1.0.1) (2026-02-22)


### Bug Fixes

* **ci:** integrate deploy job into release-please workflow ([#112](https://github.com/niart120/5genSearch-web/issues/112)) ([ff414df](https://github.com/niart120/5genSearch-web/commit/ff414dfe3e3ebdb4821ecf25e11ee9d1b0e03a71))

## 1.0.0 (2026-02-21)


### ⚠ BREAKING CHANGES

* **wasm:** species_id and level moved from GeneratedPokemonData to CorePokemonData
* generate_pokemon_list and generate_egg_list now use PokemonFilter/EggFilter instead of IvFilter

### Features

* add encounter data layer (scraper, service, i18n, refactoring) ([#74](https://github.com/niart120/5genSearch-web/issues/74)) ([32df55a](https://github.com/niart120/5genSearch-web/commit/32df55a5552939ac35bfd098d78caf15acdf4379))
* Add items data module, batch resolve APIs, and integration tests ([d198db0](https://github.com/niart120/5genSearch-web/commit/d198db09a922394db67b701cab1b210f30c394fd))
* Add resolve module for UI data conversion (UiPokemonData, UiEggData) ([79bd8ea](https://github.com/niart120/5genSearch-web/commit/79bd8eaba32b4d62aba053097127e4ed2572ab96))
* Add resolve module for UI data conversion and display helper methods ([ea183dd](https://github.com/niart120/5genSearch-web/commit/ea183dd74ea47b08212158a941d82c0a01a15991))
* add start_seed and end_seed to mtseed task definition in Worker Types tests ([67c15bb](https://github.com/niart120/5genSearch-web/commit/67c15bb3f51aed1b09767a60fe91c40977a53729))
* app icon branding and OGP metadata ([#108](https://github.com/niart120/5genSearch-web/issues/108)) ([9faaaf4](https://github.com/niart120/5genSearch-web/commit/9faaaf4ce3b02d79f47eccda36d318b002204dbb))
* consolidate git hooks with Husky (local_075) ([#86](https://github.com/niart120/5genSearch-web/issues/86)) ([391461c](https://github.com/niart120/5genSearch-web/commit/391461ca9572443955d91604c1f4fc264751a65e))
* Datetime Search API 再設計 - DateRangeParams 導入と Worker 活用最適化 ([090a284](https://github.com/niart120/5genSearch-web/commit/090a284a9a5af93c0f97011295ba7cb9182c100e))
* **datetime_search:** MtseedDatetimeSearcher redesign (local_015) ([8d53bff](https://github.com/niart120/5genSearch-web/commit/8d53bfff01a4bd49b0898981a184ad71f362f9d5))
* DS Config feature ([#62](https://github.com/niart120/5genSearch-web/issues/62)) ([19168c6](https://github.com/niart120/5genSearch-web/commit/19168c681bd640211051da0689d4c5ca71ef8318))
* DSi/3DS NAZO値対応 ([#46](https://github.com/niart120/5genSearch-web/issues/46)) ([b815955](https://github.com/niart120/5genSearch-web/commit/b815955f993f9c09f6837cb6e0e76f20f61cff50))
* **egg-search:** タマゴ日時検索機能の実装 ([#73](https://github.com/niart120/5genSearch-web/issues/73)) ([eab1d45](https://github.com/niart120/5genSearch-web/commit/eab1d45174270d48b8ef098b9e92a594e4fb0dc6))
* **egg:** タマゴ生成処理のリファクタリング (local_017) ([#16](https://github.com/niart120/5genSearch-web/issues/16)) ([dd9518b](https://github.com/niart120/5genSearch-web/commit/dd9518ba349f6ff299059248be04fa77a0c25256))
* Feature Store 導入 — フォーム入力永続化・検索結果保持 ([#100](https://github.com/niart120/5genSearch-web/issues/100)) ([839a84d](https://github.com/niart120/5genSearch-web/commit/839a84d7b98f67e8d8956c8018a62cc4698de110))
* Filter再設計とEggDatetimeSearcher実装 ([#20](https://github.com/niart120/5genSearch-web/issues/20)) ([3cdf1c3](https://github.com/niart120/5genSearch-web/commit/3cdf1c31aaf6aab969dffffe46771658bd096b4e))
* **generation:** add Game Offset calculation spec ([f7d7214](https://github.com/niart120/5genSearch-web/commit/f7d7214bbf7cf2b74953ac276fa3eede922fcaf0))
* **generation:** add HeldItemSlot type and held item judgment ([3437bf5](https://github.com/niart120/5genSearch-web/commit/3437bf5dfc676f5a15e0b6b22a24981eae7cdfba))
* **generation:** add MovingEncounterInfo and SpecialEncounterInfo support ([#5](https://github.com/niart120/5genSearch-web/issues/5)) ([cfdab9f](https://github.com/niart120/5genSearch-web/commit/cfdab9f39ec9c25efc5b0184272c0d4bf8978f59))
* **generation:** implement generation algorithm module (local_004) ([#3](https://github.com/niart120/5genSearch-web/issues/3)) ([70dd3ca](https://github.com/niart120/5genSearch-web/commit/70dd3ca05d0d0c9077a1a367f86e8f6ebd90ae42))
* **generation:** integrate EncounterResult into wild pokemon generation flow ([#8](https://github.com/niart120/5genSearch-web/issues/8)) ([ff9e508](https://github.com/niart120/5genSearch-web/commit/ff9e508b9bdaf93be15dd1d4bbf12effb2b00176))
* GPU MT Seed IV Search の実装 ([#89](https://github.com/niart120/5genSearch-web/issues/89)) ([0ca0ded](https://github.com/niart120/5genSearch-web/commit/0ca0dedd92bcf6ce52884adb0f08b0ecaaf32f4d))
* **gpu:** AsyncIterator API に再設計 (local_024) ([#23](https://github.com/niart120/5genSearch-web/issues/23)) ([aea0072](https://github.com/niart120/5genSearch-web/commit/aea0072efb76d05924e72a9c44f72d5f2d6f40f4))
* **gpu:** GPU compute redesign for MT Seed datetime search ([#21](https://github.com/niart120/5genSearch-web/issues/21)) ([b0446a2](https://github.com/niart120/5genSearch-web/commit/b0446a21bd2d0a8311cca0e67455de36ca7d1d39))
* **gpu:** ITEMS_PER_THREAD + GpuProfile WASM detection ([#88](https://github.com/niart120/5genSearch-web/issues/88)) ([5ffee19](https://github.com/niart120/5genSearch-web/commit/5ffee1913e7557b7dde97ae284b75f42c91253c8))
* GPU検索API統一 (local_037) ([#43](https://github.com/niart120/5genSearch-web/issues/43)) ([91733e5](https://github.com/niart120/5genSearch-web/commit/91733e5a386e53f811ddb19661a7fb04d4f36d36))
* HeaderにCategoryNavを統合 & 数値入力のIME自動無効化 ([#70](https://github.com/niart120/5genSearch-web/issues/70)) ([cb6384a](https://github.com/niart120/5genSearch-web/commit/cb6384ad2ecb22ccc3da4cd6472ea9956086e1ae))
* **i18n:** Lingui 基盤導入と i18n インフラ構築 ([#50](https://github.com/niart120/5genSearch-web/issues/50)) ([b438bd5](https://github.com/niart120/5genSearch-web/commit/b438bd5b1ae7b7e2ce020d3a2591837c729b58da))
* ID調整 (TID Adjust) 機能を実装 ([#91](https://github.com/niart120/5genSearch-web/issues/91)) ([b754d52](https://github.com/niart120/5genSearch-web/commit/b754d5289f05adefbf8a34c5b4343582e5355cf5))
* implement MT Seed Search feature ([#90](https://github.com/niart120/5genSearch-web/issues/90)) ([1412b88](https://github.com/niart120/5genSearch-web/commit/1412b88c4429f56832f2d298f13917e6f2e73252))
* implement parallel execution support for MtseedSearcher with task generation ([605d0db](https://github.com/niart120/5genSearch-web/commit/605d0dbfd0585c96e5a2918dd1e97f1417fd440e))
* implement SeedOrigin import/transfer (local_086) ([#98](https://github.com/niart120/5genSearch-web/issues/98)) ([a3052f3](https://github.com/niart120/5genSearch-web/commit/a3052f3b944434911b7b024064d927e2a4df98db))
* implement two-layer navigation (Category + Feature) ([#65](https://github.com/niart120/5genSearch-web/issues/65)) ([b6d395c](https://github.com/niart120/5genSearch-web/commit/b6d395c92f279e223d9e54ff48dd6efe4077bff1))
* implement Zustand state management for DS settings, trainer info, and UI settings ([30bb944](https://github.com/niart120/5genSearch-web/commit/30bb944c7357eacb46476f5dba3562527f2ca4c0))
* **local_003:** 起動時刻検索エンジン実装 ([87ea84e](https://github.com/niart120/5genSearch-web/commit/87ea84e60f1e349ec3fbf2f9adcb8896f51da0d0))
* **local_003:** 起動時刻検索エンジン実装 ([#2](https://github.com/niart120/5genSearch-web/issues/2)) ([87ea84e](https://github.com/niart120/5genSearch-web/commit/87ea84e60f1e349ec3fbf2f9adcb8896f51da0d0))
* local_005/006 - GenerationSource 追加と高度検索機能実装 ([#6](https://github.com/niart120/5genSearch-web/issues/6)) ([495b730](https://github.com/niart120/5genSearch-web/commit/495b730a3aee667df53f62b8b3341c4c8cf1e9b5))
* **local_005:** Pokemon Generation Flow 実装 ([#4](https://github.com/niart120/5genSearch-web/issues/4)) ([70abc38](https://github.com/niart120/5genSearch-web/commit/70abc38a95b81e7635258091bd7b483947d49432))
* local_068-070 minor improvements ([#83](https://github.com/niart120/5genSearch-web/issues/83)) ([ac83b3e](https://github.com/niart120/5genSearch-web/commit/ac83b3e521e78a9c55ddda29563c07f58bf6195f))
* migrate shiny_charm from PokemonGenerationParams to GameStartConfig ([#49](https://github.com/niart120/5genSearch-web/issues/49)) ([77bf400](https://github.com/niart120/5genSearch-web/commit/77bf400652e2de694d71ad495cbcb034958b0d3c))
* MtseedSearcher 並列化対応 + 検索タスク生成サービス ([#45](https://github.com/niart120/5genSearch-web/issues/45)) ([86195be](https://github.com/niart120/5genSearch-web/commit/86195be2602e5498bf8e9fa002e424045f450c6b))
* Needle Search 機能の実装 ([#92](https://github.com/niart120/5genSearch-web/issues/92)) ([3ec15f4](https://github.com/niart120/5genSearch-web/commit/3ec15f4854ebdd79d0ace7818f016d06f084cbda))
* Phase 2 UIコンポーネント追加 ([#53](https://github.com/niart120/5genSearch-web/issues/53)) ([5f40941](https://github.com/niart120/5genSearch-web/commit/5f4094103dc4c548f905d696bbf6b1b58e62c542))
* Phase2 レイアウトコンポーネント実装 ([#57](https://github.com/niart120/5genSearch-web/issues/57)) ([0ec1f7f](https://github.com/niart120/5genSearch-web/commit/0ec1f7f27c08e35d6ae3a3c9b3a6cb2f48be1a62))
* **pokemon-list:** ポケモンリストページの実装 ([#80](https://github.com/niart120/5genSearch-web/issues/80)) ([facc55f](https://github.com/niart120/5genSearch-web/commit/facc55fad7e75117bd77e60f3a2ed1a165f20553))
* Rename design-notes.md for clarity to avoid confusion with architecture document ([42e5ae4](https://github.com/niart120/5genSearch-web/commit/42e5ae40636a392526f7d322bd8204c1eb56600a))
* Seed IV tooltip (local_084) ([#95](https://github.com/niart120/5genSearch-web/issues/95)) ([4cb5489](https://github.com/niart120/5genSearch-web/commit/4cb54891b9eafef6f875dfd47b7073c2f2bf1459))
* Seed テンプレート機能を実装 ([#94](https://github.com/niart120/5genSearch-web/issues/94)) ([2eb16d5](https://github.com/niart120/5genSearch-web/commit/2eb16d5b69ace47ed5104554742db809af0f5c8d))
* SHA-1 Hash Engine Implementation (local_002) ([#1](https://github.com/niart120/5genSearch-web/issues/1)) ([7dd2658](https://github.com/niart120/5genSearch-web/commit/7dd26583dd6abd145e1826ccaa7843425c15ed45))
* Sidebar プロファイル管理機能を実装 ([#101](https://github.com/niart120/5genSearch-web/issues/101)) ([25dd954](https://github.com/niart120/5genSearch-web/commit/25dd9542b080a243257773aba4b40848e1adf3b6))
* **spec:** add specification format guidelines and required sections ([6b397ff](https://github.com/niart120/5genSearch-web/commit/6b397ff062399088974068983f893ddd81075af6))
* static encounter data integration ([#76](https://github.com/niart120/5genSearch-web/issues/76)) ([4bbb91b](https://github.com/niart120/5genSearch-web/commit/4bbb91bba07f99c83509e2ad6f64a30d0456eb6a))
* **test:** TypeScript テスト戦略を導入 (local_032) ([#39](https://github.com/niart120/5genSearch-web/issues/39)) ([8d00ae9](https://github.com/niart120/5genSearch-web/commit/8d00ae9951a93e223080a5d999c676a7dff495b9))
* Timer0/VCount範囲入力コンポーネント実装 ([#56](https://github.com/niart120/5genSearch-web/issues/56)) ([96e52ce](https://github.com/niart120/5genSearch-web/commit/96e52ce1a4f8e1ed8cdf6ce071f3015dbed5567c))
* Toast コンポーネント実装 (local_049) ([#61](https://github.com/niart120/5genSearch-web/issues/61)) ([009321b](https://github.com/niart120/5genSearch-web/commit/009321b146725e6a1958d40efeac79b56fb54702))
* TrainerInfo 検索機能の追加 ([#28](https://github.com/niart120/5genSearch-web/issues/28)) ([5f47989](https://github.com/niart120/5genSearch-web/commit/5f47989f3a04def88155a51266ca708e8caef3d9))
* **types:** Generation型リファクタリング (local_025) ([#27](https://github.com/niart120/5genSearch-web/issues/27)) ([23b43ce](https://github.com/niart120/5genSearch-web/commit/23b43ce7488cc78e1c9e7a3a15f48192453ba3d8))
* UI polish - design-notes rename, language/theme toggles, WelcomePage ([#63](https://github.com/niart120/5genSearch-web/issues/63)) ([0539b76](https://github.com/niart120/5genSearch-web/commit/0539b7602930d9cecc8a2f140eb1d1328e789a63))
* UI/UX polish (P-02 ~ P-22) ([#106](https://github.com/niart120/5genSearch-web/issues/106)) ([dd1674e](https://github.com/niart120/5genSearch-web/commit/dd1674e3b448569a2e5157799fada9fff9a7762d))
* update .gitignore to include WASM build output and preserve necessary files ([f430d44](https://github.com/niart120/5genSearch-web/commit/f430d448c9bba933027af6cbde650dedda6b31aa))
* UX/UI improvements — SeedInput タブ別 origins 独立管理 & KeyInput ダイアログ化 ([#102](https://github.com/niart120/5genSearch-web/issues/102)) ([d8fdd4d](https://github.com/niart120/5genSearch-web/commit/d8fdd4d1a31395810c77466204ccad24ea4cc5c0))
* WASM binding verification and build optimization ([#38](https://github.com/niart120/5genSearch-web/issues/38)) ([a22e64d](https://github.com/niart120/5genSearch-web/commit/a22e64dd9d3feb89bf05bd228bac3d7744fd9d3b))
* WASM ビルド構成を整備 ([#36](https://github.com/niart120/5genSearch-web/issues/36)) ([007fe69](https://github.com/niart120/5genSearch-web/commit/007fe69b011a2f5332d297d970f643b09d81e41d))
* **wasm-pkg:** Criterionベンチマーク基盤とGPU処理バグ修正 ([#22](https://github.com/niart120/5genSearch-web/issues/22)) ([59c5f3f](https://github.com/niart120/5genSearch-web/commit/59c5f3fa212e96bbd9553137ac7b748da9cb3c3c))
* **wasm:** Add display helper methods for UI data conversion ([b28cdbc](https://github.com/niart120/5genSearch-web/commit/b28cdbcf559a8b5806329a66a35e928b9b6a2f8d))
* **wasm:** Add Nature::stat_modifiers() and stats calculation module ([c0a6f1f](https://github.com/niart120/5genSearch-web/commit/c0a6f1ff869ad1c335012f88821bebe292856131))
* **wasm:** Add species data generation script and data module ([f880107](https://github.com/niart120/5genSearch-web/commit/f88010773c832bf5408bc0e44bd71d5dc879d302))
* **wasm:** add species_id to EggGenerationParams ([34aa6ed](https://github.com/niart120/5genSearch-web/commit/34aa6ed8214805116682d539b866b8ba5030b0ae))
* **wasm:** export get_species_name via wasm_bindgen (local_066) ([#79](https://github.com/niart120/5genSearch-web/issues/79)) ([43b067c](https://github.com/niart120/5genSearch-web/commit/43b067c2cad0f37840b2be7baac4f02ed35c3597))
* **wasm:** implement types and core foundation (local_001) ([1ca741e](https://github.com/niart120/5genSearch-web/commit/1ca741e859bce5f616c128b1fce1cb382c8503c5))
* **wasm:** move species_id and level to CorePokemonData ([1446cca](https://github.com/niart120/5genSearch-web/commit/1446cca78468ee70e1d12279acd63cbfe5f0a157))
* **wasm:** upgrade wgpu to 28 and unpin wasm/rust versions ([#104](https://github.com/niart120/5genSearch-web/issues/104)) ([339928b](https://github.com/niart120/5genSearch-web/commit/339928b193245b3fd3e3ee7b3e59a7f2fcd4057c))
* Worker基盤実装 ([#40](https://github.com/niart120/5genSearch-web/issues/40)) ([ad16b6d](https://github.com/niart120/5genSearch-web/commit/ad16b6dbfd312338608b3b37f5641f6948c13775))
* データ表示部品 (DataTable, ResultCard, ProgressBar, Badge) を実装 ([#59](https://github.com/niart120/5genSearch-web/issues/59)) ([1d93392](https://github.com/niart120/5genSearch-web/commit/1d93392345697fef4f449fcb7e8a46591ef41867))
* トレーナー設定フォーム（TID/SID）追加 ([#78](https://github.com/niart120/5genSearch-web/issues/78)) ([b5f6c6d](https://github.com/niart120/5genSearch-web/commit/b5f6c6dc9c09aa6790bd0583fcfd88cb66ca05cf))
* フォーム部品仕様・実装 (Phase 2) ([#54](https://github.com/niart120/5genSearch-web/issues/54)) ([094a9a2](https://github.com/niart120/5genSearch-web/commit/094a9a2a6368f50812bbc4166a4627810fb317e6))
* 各 feature フォームの初期値見直し (local_087) ([#99](https://github.com/niart120/5genSearch-web/issues/99)) ([c0255fa](https://github.com/niart120/5genSearch-web/commit/c0255fa57155a7d2c9c29e5933bd2832929a335e))
* 日時検索機能の実装と SearchControls 共通化 ([#71](https://github.com/niart120/5genSearch-web/issues/71)) ([73e8dba](https://github.com/niart120/5genSearch-web/commit/73e8dba3818a76d8f72c646fe42e0aea40b898be))
* 検索結果エクスポート機能 (JSON/CSV/TSV) ([#97](https://github.com/niart120/5genSearch-web/issues/97)) ([550f7e0](https://github.com/niart120/5genSearch-web/commit/550f7e067c7581c116797c61b3d15a66330fb238))
* 検索結果件数の事前見積もり・警告ダイアログを追加 ([#93](https://github.com/niart120/5genSearch-web/issues/93)) ([7ebae23](https://github.com/niart120/5genSearch-web/commit/7ebae2343715cf9fe981b055ccfdf3964d24cb44))


### Bug Fixes

* add packages/wasm to .prettierignore and apply formatting ([d40fed0](https://github.com/niart120/5genSearch-web/commit/d40fed08598777f03a16e7dc5aa25c558bdec1b5))
* CI で dtolnay/rust-toolchain を使用、Phase 0 完了をマーク ([30da50f](https://github.com/niart120/5genSearch-web/commit/30da50ff4e4190c6abca44694251df49c465c246))
* **ci:** add check for wasm-opt version in CI workflow ([7bf43d7](https://github.com/niart120/5genSearch-web/commit/7bf43d7185bffe23011661d42eec4479749ea5be))
* **ci:** streamline wasm workflow ([91f288d](https://github.com/niart120/5genSearch-web/commit/91f288def72cfed00d5b095decf4f3b492308940))
* **ci:** use newer wasm-opt for wasm build ([9d54377](https://github.com/niart120/5genSearch-web/commit/9d543774164e6e839afd0efef0468099ce9d0d37))
* **docs:** 個体生成ドキュメントの整合性を改善 ([6426481](https://github.com/niart120/5genSearch-web/commit/64264810dc43e7c627830fa3dae34bd9b5b19976))
* **encounter:** make held item judgment slot-dependent ([ef57c5f](https://github.com/niart120/5genSearch-web/commit/ef57c5f83b28eaefe84bf4e269f0d1ffc5400a00))
* **encounter:** move gender_threshold to EncounterSlotConfig ([d4c0ac1](https://github.com/niart120/5genSearch-web/commit/d4c0ac1898026ab8dd2408da6a82a07a6e40040e))
* format scripts/generate-species-data.js with prettier ([bb9fffa](https://github.com/niart120/5genSearch-web/commit/bb9fffa74d61522c991e830f9c4712d50255df4d))
* **generation:** add has_compound_eyes to PokemonGenerationConfig ([b025b12](https://github.com/niart120/5genSearch-web/commit/b025b128a84a57adfe64c3da45a006d1c8552413))
* **gpu:** wgpu v28 ネイティブバックエンド対応 & GPU プロファイル判定リファクタ ([#105](https://github.com/niart120/5genSearch-web/issues/105)) ([bb70669](https://github.com/niart120/5genSearch-web/commit/bb706690d8735a5d5e33fd35e217708a12beb21b))
* minor tweaks (icon loading, egg feature restrictions, sort order) ([#111](https://github.com/niart120/5genSearch-web/issues/111)) ([321e899](https://github.com/niart120/5genSearch-web/commit/321e899ddc9a87c8e713b9ac6da1c4ecad5c5dc1))
* MT Seed 起動時刻検索 CPU 経路の WASM 未初期化エラー修正・バッチサイズ改善 ([#72](https://github.com/niart120/5genSearch-web/issues/72)) ([56e7904](https://github.com/niart120/5genSearch-web/commit/56e79046552428ff8ab02735d8b326cb48ea6466))
* pin js-sys to =0.3.85 to avoid 0.3.87 compile breakage ([788a04d](https://github.com/niart120/5genSearch-web/commit/788a04d2bdf2361737ae398584f148f7c3d5b46a))
* remove cargo-watch from the migration plan ([4b63e9f](https://github.com/niart120/5genSearch-web/commit/4b63e9fc38a2db8e60b38ee888685e733b838c9e))
* remove unnecessary --no-verify flag from remote branch deletion command ([6af98b0](https://github.com/niart120/5genSearch-web/commit/6af98b0c050a0f5ab59ddb61bc99c940d89ba8ba))
* resolve lint errors from StatsFilter migration ([e33e6dc](https://github.com/niart120/5genSearch-web/commit/e33e6dc3e4e1417bd49e8a64ea46055fe9903af5))
* **simd:** Select トレイトをインポートして nightly 互換性を修正 ([728a39d](https://github.com/niart120/5genSearch-web/commit/728a39d08d86df34c8108a987b4476a7e3ccdede))
* **spec:** GenerationSource::Datetime uses datetime instead of seed ([d2d941a](https://github.com/niart120/5genSearch-web/commit/d2d941a1a7aff6480b1de709b8c9ea396209e078))
* TimeRange を独立軸直積方式に修正 ([#55](https://github.com/niart120/5genSearch-web/issues/55)) ([1a069b6](https://github.com/niart120/5genSearch-web/commit/1a069b66759a20866f61e65ccec6abe913dd1781))
* サイドバー固定配置・グローバル max-width 廃止 (local_058) ([#69](https://github.com/niart120/5genSearch-web/issues/69)) ([82b2e49](https://github.com/niart120/5genSearch-web/commit/82b2e49d9a88b4545b7928c3703c5d49d63614f0))


### Performance Improvements

* search throughput optimization ([#87](https://github.com/niart120/5genSearch-web/issues/87)) ([9a9741c](https://github.com/niart120/5genSearch-web/commit/9a9741cb2e04bbeca8e0fb2628cecd1f9e2007a3))
