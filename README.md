# Moon Holdings · Crypto charts, alerts and backtesting

[Moon Holdings](https://moon.holdings/) builds **Moon Holdings Pro** for Mac and Windows and publishes reproducible market studies through **Moon Research**. [About the project](https://moon.holdings/about/) · [X](https://x.com/useMoonAgent) · [Product Hunt](https://www.producthunt.com/products/moon-holdings-pro)

[Desktop download](https://moon.holdings/download/) · [Free and Pro](https://moon.holdings/subscription/) · [Release notes](https://moon.holdings/releases/) · [中文指南](https://moon.holdings/guides/?lang=zh-Hans)

Moon Holdings Pro is a desktop workspace for crypto charts, alerts, signal replay and backtesting on Apple silicon Macs and Windows x64 PCs. This public repository contains web resources and review templates, not the desktop application's source code. Use the official download page for installers and checksums.

![Moon Holdings Pro market radar](https://moon.holdings/static/moon-site/assets/pro-tour-radar-en-v2.webp)

## Moon Research · 市场研究

[Research notes · 双语复算笔记](./research/) · [Studies and datasets · 研究与数据](https://moon.holdings/research/?utm_source=github&utm_medium=referral)

Each dated note includes the sample, its limits, a replication example and links to the data. Dates refer to the Monday of the issue week.

**Breakout distance · 突破幅度** — A larger close outside a range separated volatility more clearly than direction in 5,159 historical observations. [Read the study](https://moon.holdings/guides/crypto-breakout-distance-study/) · [中文原文](https://moon.holdings/guides/crypto-breakout-distance-study/?lang=zh-Hans) · [Recalculate with Node.js](./research/breakout-distance.mjs)

[Subscribe via RSS](https://moon.holdings/research/feed.xml) · [中文研究订阅](https://moon.holdings/research/zh-Hans.xml)

## Try a review without connecting an exchange account

1. Pick a single venue and BTC/USDT perpetual. Record its interval and timezone.
2. Freeze the upper edge of a range before the next candle. Note the first 15-minute close above it. This alone is a useful baseline.
3. At that instant, check the most recent **closed** hourly trend and five-minute volume. Do not use an hourly candle that was still forming. On Pro, the Market Radar **Confluence** preset combines these checks. Free includes single-condition scanning, up to 16 linked charts and bar replay.
4. After one hour, record the highest, lowest and final price separately. Keep filtered events and missing observations. A large move is not necessarily a correct direction call.

[Download the blank CSV](./signal-review.csv) or use it in a spreadsheet. The [field notes](./REVIEW.md) include a worked example and formulas. No keys, orders or paid API needed for the worksheet.

## Choose a workflow · 按任务选择指南

| Question | English | 中文 |
| --- | --- | --- |
| Charting, alerts and custom scripts | [Moon vs TradingView](https://moon.holdings/guides/moon-holdings-vs-tradingview/) | [多周期提醒与脚本迁移](https://moon.holdings/guides/moon-holdings-vs-tradingview/?lang=zh-Hans) |
| Derivatives and event coverage | [Moon vs CoinGlass](https://moon.holdings/guides/moon-holdings-vs-coinglass/) | [核对跨所数据与单所事件](https://moon.holdings/guides/moon-holdings-vs-coinglass/?lang=zh-Hans) |
| Breakout plus volume | [Combine three intervals](https://moon.holdings/guides/breakout-volume-radar/) | [多周期放量突破提醒](https://moon.holdings/guides/breakout-volume-radar/?lang=zh-Hans) |
| Heat versus evidence | [Verify liquidations](https://moon.holdings/guides/liquidation-heatmap-vs-events/) | [清算热区与真实爆仓](https://moon.holdings/guides/liquidation-heatmap-vs-events/?lang=zh-Hans) |
| Divergence timing | [Replay MACD](https://moon.holdings/guides/macd-divergence-replay/) | [连续背离怎么复盘](https://moon.holdings/guides/macd-divergence-replay/?lang=zh-Hans) |
| Costs and holdout tests | [Audit a backtest](https://moon.holdings/guides/backtest-cost-check/) | [扣费后回测](https://moon.holdings/guides/backtest-cost-check/?lang=zh-Hans) |

## 手动复盘

选定同一家交易所、同一永续合约。用收盘价突破事先固定的区间上沿作为基准，记录当时已经收盘的小时趋势和五分钟成交量。满一小时后，分别填写最高、最低和最终收盘价。不要漏记被过滤的信号，也不要把缺失数据填成零。

[空白表格](./signal-review.csv) · [字段与计算示例](./REVIEW.md) · [桌面端下载](https://moon.holdings/download/?lang=zh-Hans) · [使用帮助](https://moon.holdings/help/?lang=zh-Hans)

Published by Moon Holdings. These are research examples, not financial advice, independent reviews or endorsements from other platforms. Never post API keys, recovery phrases, account data or private trading logs in public issues.
