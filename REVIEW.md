# Signal review sheet · 信号复盘表

[CSV](./signal-review.csv) · [Setup](https://moon.holdings/guides/breakout-volume-radar/) · [设置示例](https://moon.holdings/guides/breakout-volume-radar/?lang=zh-Hans)

Use one row per distinct event. Define the test before looking forward. Use a single venue, contract and price source throughout. Store timestamps as UTC ISO 8601. These are worksheet conventions, not an import format.

一条独立事件占一行。复盘前固定交易所、合约、价格口径和观察窗口，时间用 UTC。表格用于手动记录，不是软件导入格式。

| Columns | Meaning · 含义 |
| --- | --- |
| A–C | Venue, contract and rule version · 交易所、合约、规则版本 |
| D–E | First observable UTC time and reference price at detection · 首次可见时间及当时参考价，不能用事后标记位置 |
| F–H | Latest 1h, 15m, 5m closes known at D · 触发时已知的三个收盘时刻，均不晚于 D |
| I–K | Trend, breakout and volume results: yes / no / unknown · 趋势、突破及成交量条件，缺失写 unknown |
| L | Combined result: pass / filtered / unknown · 组合结果，保留未通过样本 |
| M–O | High, low and final close in the next complete hour · 后续一小时内最高价、最低价和期末收盘价 |
| P–Q | complete / pending / missing, then notes · 数据是否齐全、待观察或缺失，以及备注 |

**Worked example · 假设算例**

At 10:20 UTC the latest completed closes can be 10:00, 10:15 and 10:20. Suppose the reference price is 100, the next hour reaches 103 and 98, and closes at 99. The largest absolute excursion is 3%, but the final move is −1%. A predicted rise missed direction even though the move exceeded 2%.

10:20 时能看到的最近收盘分别为 10:00、10:15、10:20。假设参考价 100，随后一小时最高 103、最低 98、收盘 99。最大绝对偏移为 3%，最终变化为 −1%。以 2% 为波动门槛时，波动达标，但预测上涨仍算方向错误。

For a complete row with positive prices, add two columns formatted as percentages. 仅在价格完整、为正且窗口已结束时计算，并设置百分比格式。

- Excursion / 最大绝对偏移: `=IF(AND(P2="complete",COUNT(E2,M2:O2)=4,MIN(E2,M2:O2)>0),MAX(ABS(M2/E2-1),ABS(N2/E2-1)),"")`
- Closing move / 收盘变化: `=IF(AND(P2="complete",COUNT(E2,M2:O2)=4,MIN(E2,M2:O2)>0),O2/E2-1,"")`

Keep filtered cases in a separate group, exclude incomplete windows from hit rates and report both counts. The reference price is not a fill. These calculations are not P&L.

过滤样本单独分组；不完整窗口不计命中率，分别报告数量。参考价不是成交价，以上计算不代表交易盈亏。
