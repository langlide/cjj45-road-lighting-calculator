---
title: CJJ 45 Road Lighting Calculator v1.1.22
emoji: 💡
colorFrom: blue
colorTo: green
sdk: static
app_file: index.html
pinned: false
license: mit
short_description: Langlide China OEM Factory · GB/CJJ/JTG · LLD-* Spec Archive
---

# CJJ 45 道路照明计算器 / CJJ 45 Road Lighting Calculator v1.1.22

> Jiangsu Langlide China OEM Factory · GB/CJJ/JTG · LLD-* CAD/IES Spec Archive

**Version: v1.1.22** · Data: langlide.com catalog generation 130 · Tests: ```node tests/golden.test.js```

**中文**：依据 CJJ 45《城市道路照明设计标准》的利用系数法，估算维持平均照度、照明功率密度（LPD）、满足目标照度的最大杆距与 S/H，并校核整灯光效（达标口径固定为 ≥ 180 lm/W，含 180）。内置 72 个 langlide.com 真实照明类 LLD-* 型号，直链免费 IES LM-63（.ies）、EULUMDAT（.ldt）、CAD（.dxf）与 IFC4（.ifc）文件。

**English**: Static CJJ 45 estimator (lumen method) for average maintained illuminance, LPD, maximum spacing and S/H, with a fixed efficacy criterion of ≥ 180 lm/W (inclusive) for 72 real LLD-* luminaires and direct links to their free .ies / .ldt / .dxf / .ifc files.

## 型号 Models

| 型号 Model | 名称 Name | H m | W | lm | lm/W | CCT K | 配光 | 产品页 Page |
|---|---|---|---|---|---|---|---|---|
| LLD-SL08 | AI 智慧路灯 / Smart street light | 8 | 90 | 16650 | 180 | 4000 | Type III-M | [中文](https://langlide.com/products/ai-smart-street-lights) · [EN](https://langlide.com/en/products/ai-smart-street-lights) |
| LLD-HM25 | 高杆灯 / High mast lighting | 25 | 900 | 166500 | 180 | 4000 | Type V | [中文](https://langlide.com/products/high-mast-lights) · [EN](https://langlide.com/en/products/high-mast-lights) |
| LLD-SP08 | 分体式 AI 太阳能路灯 / Split solar street light | 8 | 60 | 11100 | 180 | 4000 | Type II-M | [中文](https://langlide.com/products/split-ai-solar-street-lights) · [EN](https://langlide.com/en/products/split-ai-solar-street-lights) |
| LLD-IN06 | 一体化 AI 太阳能路灯 / All-in-one solar street light | 6 | 40 | 7400 | 180 | 4000 | Type II-S | [中文](https://langlide.com/products/all-in-one-ai-solar-street-lights) · [EN](https://langlide.com/en/products/all-in-one-ai-solar-street-lights) |
| LLD-CY04 | 庭院灯 / Courtyard light | 4 | 30 | 5550 | 180 | 3000 | Type VS | [中文](https://langlide.com/products/courtyard-lights) · [EN](https://langlide.com/en/products/courtyard-lights) |
| LLD-SL21 | 园区分隔带双臂智慧路灯 / Twin-Arm Smart Light for Campus Medians | 9 | 100 | 19000 | 190 | 3000 | Type II-L | [中文](https://langlide.com/products/smart-light/sl21-campus-double-arm) · [EN](https://langlide.com/en/products/smart-light/sl21-campus-double-arm) |
| LLD-SL22 | 斜切刀锋双臂智慧园区路灯（9 m，双侧各 100 W） / Chamfered Blade Twin-Arm Campus Smart Pole, 9 m, 100 W per Side | 9 | 100 | 19200 | 192 | 4000 | Type II-L | [中文](https://langlide.com/products/smart-light/sl22-chamfer-blade-campus) · [EN](https://langlide.com/en/products/smart-light/sl22-chamfer-blade-campus) |
| LLD-SL23 | 12 m 多腔滑槽方柱智慧综合杆（150 W 快速路照明） / 12 m Multi-Channel Slotted Smart Pole for Expressway Lighting, 150 W | 12 | 150 | 30000 | 200 | 4000 | Type III-M | [中文](https://langlide.com/products/smart-light/sl23-expressway-slotted-column) · [EN](https://langlide.com/en/products/smart-light/sl23-expressway-slotted-column) |
| LLD-SL24 | 9米100瓦飞檐双臂智慧园区路灯 / 9 m 100 W Upturned-Eave Twin-Arm Smart Campus Light | 9 | 100 | 19000 | 190 | 3000 | Type II-L | [中文](https://langlide.com/products/smart-light/upturned-eave-campus-median) · [EN](https://langlide.com/en/products/smart-light/upturned-eave-campus-median) |
| LLD-SL25 | 12米150瓦双层飞翼快速路智慧杆 / 12 m 150 W Twin-Fin Expressway Smart Pole | 12 | 150 | 30000 | 200 | 4000 | Type III-M | [中文](https://langlide.com/products/smart-light/swept-wing-expressway-radar) · [EN](https://langlide.com/en/products/smart-light/swept-wing-expressway-radar) |
| LLD-SL26 | 9米120瓦沿海C形连续冷弯智慧路灯 / 9 m 120 W Coastal C-Arc Smart Street Light | 9 | 120 | 22800 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/smart-light/coastal-continuous-arc-weather) · [EN](https://langlide.com/en/products/smart-light/coastal-continuous-arc-weather) |
| LLD-SL27 | 11米180瓦斜切折臂高低双幅充电智慧路灯 / 11 m Stepped Blade-Arm Charging Streetlight | 11 | 180 | 34200 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/smart-light/stepped-arms-kerbside-charging) · [EN](https://langlide.com/en/products/smart-light/stepped-arms-kerbside-charging) |
| LLD-SL28 | 8米60瓦连续冷弯C形臂滨水绿道智慧灯杆 / 8 m 60 W Cold-Bent C-Arm Greenway Smart Pole | 8 | 60 | 11400 | 190 | 3000 | Type II-S | [中文](https://langlide.com/products/smart-light/waterfront-cold-bent-greenway) · [EN](https://langlide.com/en/products/smart-light/waterfront-cold-bent-greenway) |
| LLD-SL29 | 12米200瓦浪花弧臂能见度智慧路灯 / 12 m 200 W Wave-Arm Visibility Smart Street Light | 12 | 200 | 38000 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/smart-light/cresting-wave-interchange-visibility) · [EN](https://langlide.com/en/products/smart-light/cresting-wave-interchange-visibility) |
| LLD-SL30 | 10米140瓦浪花弧臂竖屏智慧路灯 / 10 m 140 W Wave-Arm Smart Pole with Display | 10 | 140 | 26600 | 190 | 4000 | Type II-L | [中文](https://langlide.com/products/smart-light/waterfront-wave-arm-portrait-display) · [EN](https://langlide.com/en/products/smart-light/waterfront-wave-arm-portrait-display) |
| LLD-SL31 | 7米70瓦鱼骨穿孔单臂校园智慧路灯 / 7 m 70 W Perforated Fishbone Campus Smart Light | 7 | 70 | 13300 | 190 | 4000 | Type II-M | [中文](https://langlide.com/products/smart-light/perforated-fishbone-campus-path) · [EN](https://langlide.com/en/products/smart-light/perforated-fishbone-campus-path) |
| LLD-SL32 | 13米240瓦激光回纹窗格快速路智慧杆 / 13 m 240 W Laser-Cut Fretwork Expressway Smart Pole | 13 | 240 | 45600 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/smart-light/elevated-expressway-fretwork-radar) · [EN](https://langlide.com/en/products/smart-light/elevated-expressway-fretwork-radar) |
| LLD-SL33 | 9.5米港区祥云铸铝托臂双臂智慧路灯 / 9.5 m Port Smart Light with Twin Cast Scroll Brackets | 9.5 | 130 | 24700 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/smart-light/port-cloud-scroll-twin-arm) · [EN](https://langlide.com/en/products/smart-light/port-cloud-scroll-twin-arm) |
| LLD-SL34 | 11米220瓦方宫灯顶帽双臂引桥智慧杆 / 11 m 220 W Twin Lantern-Crown Bridge Smart Pole | 11 | 220 | 41800 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/smart-light/bridge-approach-lantern-crown) · [EN](https://langlide.com/en/products/smart-light/bridge-approach-lantern-crown) |
| LLD-SL35 | 6.5米50瓦青铜竹节单臂智慧步行街灯杆 / 6.5 m 50 W Bronze Bamboo Smart Walkway Pole | 6.5 | 50 | 9500 | 190 | 3000 | Type II-S | [中文](https://langlide.com/products/smart-light/heritage-walkway-bronze-bamboo) · [EN](https://langlide.com/en/products/smart-light/heritage-walkway-bronze-bamboo) |
| LLD-SL36 | 10.5米斜切折臂高低双幅充电智慧路灯 / 10.5 m High-Low Folded-Arm EV Smart Street Light | 10.5 | 190 | 36100 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/smart-light/central-avenue-stepped-arms-shared-charging) · [EN](https://langlide.com/en/products/smart-light/central-avenue-stepped-arms-shared-charging) |
| LLD-SL37 | 14米260瓦银杏舒叶单臂站前广场智慧杆 / 14 m 260 W Ginkgo-Leaf Forecourt Smart Pole | 14 | 260 | 49400 | 190 | 4000 | Type IV-M | [中文](https://langlide.com/products/smart-light/ginkgo-arm-station-forecourt) · [EN](https://langlide.com/en/products/smart-light/ginkgo-arm-station-forecourt) |
| LLD-HM22 | 20米600瓦服务区升降式高杆灯 / 20 m 600 W Lowering High Mast for Service Areas | 20 | 600 | 111000 | 185 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/service-yard-20m-600w) · [EN](https://langlide.com/en/products/high-mast/service-yard-20m-600w) |
| LLD-HM24 | 35米1600瓦枢纽互通升降式高杆灯 / 35 m 1600 W Lowering-Ring Interchange Lighting Mast | 35 | 1600 | 304000 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/high-mast/interchange-35m-1600w) · [EN](https://langlide.com/en/products/high-mast/interchange-35m-1600w) |
| LLD-HM26 | LANGLIDE 15米450瓦广场升降式高杆灯 / LANGLIDE 15 m 450 W Lowering High-Mast Plaza Light | 15 | 450 | 90000 | 200 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/plaza-15m-450w) · [EN](https://langlide.com/en/products/high-mast/plaza-15m-450w) |
| LLD-HM27 | 18米600瓦匝道半截光升降式高杆灯 / 18 m 600 W Semi-Cutoff Ramp High Mast | 18 | 600 | 114000 | 190 | 4000 | Type IV-M | [中文](https://langlide.com/products/high-mast/interchange-ramp-asymmetric-cutoff) · [EN](https://langlide.com/en/products/high-mast/interchange-ramp-asymmetric-cutoff) |
| LLD-HM28 | 25米1000瓦编组站升降式高杆灯 / 25 m 1000 W Lowering Rail Yard High Mast | 25 | 1000 | 190000 | 190 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/rail-yard-wide-flood) · [EN](https://langlide.com/en/products/high-mast/rail-yard-wide-flood) |
| LLD-HM29 | 28米1200瓦停机坪外围截光高杆灯 / 28 m 1200 W Apron Perimeter Cutoff High Mast | 28 | 1200 | 228000 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/high-mast/apron-perimeter-asymmetric-cutoff) · [EN](https://langlide.com/en/products/high-mast/apron-perimeter-asymmetric-cutoff) |
| LLD-HM30 | 40米2000瓦跨海大桥互通升降式高杆灯 / 40 m 2000 W Coastal Interchange Lowering Mast | 40 | 2000 | 380000 | 190 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/coastal-interchange-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/coastal-interchange-lowering-ring) |
| LLD-HM31 | 22米800瓦重卡停车场升降式高杆灯 / 22 m 800 W Lowering High Mast for Truck Yards | 22 | 800 | 152000 | 190 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/bonded-truck-yard-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/bonded-truck-yard-lowering-ring) |
| LLD-HM32 | 32米1500瓦体育广场升降式高杆灯 / 32 m 1500 W Sports Plaza Lowering High Mast | 32 | 1500 | 285000 | 190 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/sports-plaza-symmetric-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/sports-plaza-symmetric-lowering-ring) |
| LLD-HM33 | 16米500瓦公交场站升降式高杆灯 / 16 m 500 W Bus Depot Lowering High Mast | 16 | 500 | 97500 | 195 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/bus-depot-charging-yard) · [EN](https://langlide.com/en/products/high-mast/bus-depot-charging-yard) |
| LLD-HM34 | 24米1080瓦沿海散货泊位截光升降式高杆灯 / 24 m 1080 W Coastal Berth Cutoff High Mast | 24 | 1080 | 205200 | 190 | 4000 | Type IV-M | [中文](https://langlide.com/products/high-mast/coastal-bulk-berth-cutoff) · [EN](https://langlide.com/en/products/high-mast/coastal-bulk-berth-cutoff) |
| LLD-HM35 | 26米1400瓦铁路集装箱场升降式高杆灯 / 26 m 1400 W Rail Container Yard Lowering High Mast | 26 | 1400 | 280000 | 200 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/inland-rail-port-gantry-yard) · [EN](https://langlide.com/en/products/high-mast/inland-rail-port-gantry-yard) |
| LLD-HM36 | 36米2400瓦全互通枢纽升降式高杆灯 / 36 m 2400 W Interchange Lowering High Mast | 36 | 2400 | 456000 | 190 | 4000 | Type V | [中文](https://langlide.com/products/high-mast/multilevel-interchange-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/multilevel-interchange-lowering-ring) |
| LLD-HM37 | 19米720瓦装卸场外围升降式高杆灯 / 19 m 720 W Loading Yard Lowering High Mast | 19 | 720 | 136800 | 190 | 4000 | Type IV-M | [中文](https://langlide.com/products/high-mast/chemical-yard-perimeter-cutoff) · [EN](https://langlide.com/en/products/high-mast/chemical-yard-perimeter-cutoff) |
| LLD-HM38 | 30米1800瓦集装箱堆场升降式高杆灯 / 30 m 1800 W Container Yard Lowering High Mast | 30 | 1800 | 351000 | 195 | 4000 | Type III-M | [中文](https://langlide.com/products/high-mast/automated-container-yard-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/automated-container-yard-lowering-ring) |
| LLD-SS23 | 高寒双向干道 10 m 分体式 AI 太阳能路灯 / Cold-Climate 10 m Split Solar Street Light for Two-Way Arterials | 10 | 100 | 19000 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/split-solar/ss23-cold-climate-arterial) · [EN](https://langlide.com/en/products/split-solar/ss23-cold-climate-arterial) |
| LLD-SS24 | 乡镇主路长阴雨型 7 m 分体式 AI 太阳能路灯 / 7 m Split Solar Street Light with AI-Based Adaptive Control for Township Main Roads During Prolonged Rain | 7 | 50 | 9500 | 190 | 4000 | Type II-M | [中文](https://langlide.com/products/split-solar/ss24-township-road) · [EN](https://langlide.com/en/products/split-solar/ss24-township-road) |
| LLD-SS25 | LANGLIDE 梅雨季储能增强型8米分体式太阳能路灯 / LANGLIDE 8 m Split Solar Street Light with Extended Monsoon Reserve | 8 | 60 | 11400 | 190 | 3000 | Type II-L | [中文](https://langlide.com/products/split-solar/ss25-monsoon-reserve) · [EN](https://langlide.com/en/products/split-solar/ss25-monsoon-reserve) |
| LLD-SS26 | 6米40瓦村道分体式太阳能路灯 / 6 m 40 W Split Solar Street Light | 6 | 40 | 7600 | 190 | 3000 | Type II-S | [中文](https://langlide.com/products/split-solar/narrow-rural-lane) · [EN](https://langlide.com/en/products/split-solar/narrow-rural-lane) |
| LLD-SS27 | 10米120瓦工业园区中央分隔带双臂分体式太阳能路灯 / 10 m 120 W Twin-Arm Split Solar Street Light | 10 | 120 | 22800 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/split-solar/industrial-median-twin-arm) · [EN](https://langlide.com/en/products/split-solar/industrial-median-twin-arm) |
| LLD-SS28 | 8米90瓦抗风沙分体式太阳能路灯 / 8 m 90 W Desert Road Split Solar Street Light | 8 | 90 | 17100 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/split-solar/windblown-desert-road) · [EN](https://langlide.com/en/products/split-solar/windblown-desert-road) |
| LLD-SS29 | 11米140瓦省道快速路分体式太阳能路灯 / 11 m 140 W Split Solar Expressway Light | 11 | 140 | 28000 | 200 | 4000 | Type III-L | [中文](https://langlide.com/products/split-solar/provincial-expressway-longitudinal-beam) · [EN](https://langlide.com/en/products/split-solar/provincial-expressway-longitudinal-beam) |
| LLD-SS30 | 7米60瓦盘山公路暖光分体式太阳能路灯 / 7 m 60 W Warm Split Solar Mountain Road Light | 7 | 60 | 11400 | 190 | 3000 | Type II-M | [中文](https://langlide.com/products/split-solar/warm-light-mountain-bends) · [EN](https://langlide.com/en/products/split-solar/warm-light-mountain-bends) |
| LLD-SS31 | 9米100瓦重卡通道防眩分体式太阳能路灯 / 9 m 100 W Freight Lane Split Solar Street Light | 9 | 100 | 19000 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/split-solar/freight-lane-glare-control) · [EN](https://langlide.com/en/products/split-solar/freight-lane-glare-control) |
| LLD-SS32 | 6.5米45瓦山地旅游公路暖光分体式太阳能路灯 / 6.5 m 45 W Warm-White Split Solar Road Light | 6.5 | 45 | 8550 | 190 | 3000 | Type II-M | [中文](https://langlide.com/products/split-solar/misty-mountain-tourist-road) · [EN](https://langlide.com/en/products/split-solar/misty-mountain-tourist-road) |
| LLD-SS33 | 8米70瓦自加热分体式太阳能乡道路灯 / 8 m 70 W Self-Heating Split Solar Road Light | 8 | 70 | 13300 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/split-solar/cold-climate-rural-road) · [EN](https://langlide.com/en/products/split-solar/cold-climate-rural-road) |
| LLD-SS34 | 10米110瓦海堤分体式太阳能路灯 / 10 m 110 W Seawall Split Solar Street Light | 10 | 110 | 20900 | 190 | 3000 | Type III-L | [中文](https://langlide.com/products/split-solar/coastal-seawall-longitudinal-lighting) · [EN](https://langlide.com/en/products/split-solar/coastal-seawall-longitudinal-lighting) |
| LLD-SS35 | 7.5米55瓦渔港环岛路分体式太阳能路灯 / 7.5 m 55 W Harbor Split Solar Street Light | 7.5 | 55 | 10450 | 190 | 3000 | Type II-L | [中文](https://langlide.com/products/split-solar/island-fishing-port) · [EN](https://langlide.com/en/products/split-solar/island-fishing-port) |
| LLD-SS36 | 9.5米130瓦开发区主干道分体式太阳能路灯 / 9.5 m 130 W Split Solar Arterial Street Light | 9.5 | 130 | 24700 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/split-solar/bifacial-arterial-road) · [EN](https://langlide.com/en/products/split-solar/bifacial-arterial-road) |
| LLD-SS37 | 12米150瓦重载干道分体式太阳能路灯 / 12 m 150 W Heavy Haul Solar Street Light | 12 | 150 | 30000 | 200 | 4000 | Type III-L | [中文](https://langlide.com/products/split-solar/heavy-haul-border-road) · [EN](https://langlide.com/en/products/split-solar/heavy-haul-border-road) |
| LLD-IS24 | 8 m 倒角款一体化太阳能路灯（60 W / 150 Wp / 640 Wh） / 8 m Chamfered All-in-One Solar Street Light (60 W / 150 Wp / 640 Wh) | 8 | 60 | 11100 | 185 | 4000 | Type III-M | [中文](https://langlide.com/products/integrated-solar/is24-dj-8m-type-iii-m) · [EN](https://langlide.com/en/products/integrated-solar/is24-dj-8m-type-iii-m) |
| LLD-IS25 | 6 m 园区一体化太阳能路灯（压铸铝款，45 W） / 6 m Die-Cast Integrated Solar Street Light, 45 W | 6 | 45 | 8325 | 185 | 3000 | Type II-M | [中文](https://langlide.com/products/integrated-solar/is25-yzct-6m-type-ii-m) · [EN](https://langlide.com/en/products/integrated-solar/is25-yzct-6m-type-ii-m) |
| LLD-IS26 | LANGLIDE 5 m 垂直套筒一体式乡村道路太阳能路灯 / LANGLIDE 5 m Vertical-Socket Solar Street Light for Rural Roads | 5 | 30 | 5550 | 185 | 3000 | Type II-S | [中文](https://langlide.com/products/integrated-solar/is26-5m-vertical-socket) · [EN](https://langlide.com/en/products/integrated-solar/is26-5m-vertical-socket) |
| LLD-IS27 | 7米70瓦次干道一体化太阳能路灯 / 7 m 70 W All-in-One Solar Street Light | 7 | 70 | 13300 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/integrated-solar/secondary-road-forward-throw) · [EN](https://langlide.com/en/products/integrated-solar/secondary-road-forward-throw) |
| LLD-IS28 | 6米50瓦镂空散热一体化太阳能路灯 / 6 m 50 W Vented All-in-One Solar Street Light | 6 | 50 | 9500 | 190 | 4000 | Type II-L | [中文](https://langlide.com/products/integrated-solar/vented-housing-industrial-access-road) · [EN](https://langlide.com/en/products/integrated-solar/vented-housing-industrial-access-road) |
| LLD-IS29 | 5.5米40瓦暖白光一体化太阳能步道灯 / 5.5 m 40 W Warm White Integrated Solar Path Light | 5.5 | 40 | 7400 | 185 | 3000 | Type II-S | [中文](https://langlide.com/products/integrated-solar/warm-white-village-footpath) · [EN](https://langlide.com/en/products/integrated-solar/warm-white-village-footpath) |
| LLD-IS30 | 6米35瓦垂直套筒一体式太阳能路灯 / 6 m 35 W Vertical-Socket Solar Street Light | 6 | 35 | 6650 | 190 | 3500 | Type II-S | [中文](https://langlide.com/products/integrated-solar/vertical-socket-village-branch-road) · [EN](https://langlide.com/en/products/integrated-solar/vertical-socket-village-branch-road) |
| LLD-IS31 | 8米80瓦广角一体化太阳能路灯 / 8 m 80 W Wide-Beam Solar Street Light | 8 | 80 | 15200 | 190 | 4000 | Type III-L | [中文](https://langlide.com/products/integrated-solar/wide-road-long-throw) · [EN](https://langlide.com/en/products/integrated-solar/wide-road-long-throw) |
| LLD-IS32 | 7.5米65瓦沿海镂空散热一体化太阳能路灯 / 7.5 m 65 W Coastal Solar Street Light | 7.5 | 65 | 12350 | 190 | 4000 | Type III-M | [中文](https://langlide.com/products/integrated-solar/coastal-vented-access-road) · [EN](https://langlide.com/en/products/integrated-solar/coastal-vented-access-road) |
| LLD-IS33 | 6.5米55瓦防眩一体化太阳能路灯 / 6.5 m 55 W Low-Glare Solar Street Light | 6.5 | 55 | 10450 | 190 | 4000 | Type II-L | [中文](https://langlide.com/products/integrated-solar/low-glare-collector-road) · [EN](https://langlide.com/en/products/integrated-solar/low-glare-collector-road) |
| LLD-IS34 | 5.5米25瓦垂直套筒一体式太阳能绿道灯 / 5.5 m 25 W All-in-One Solar Greenway Light | 5.5 | 25 | 4750 | 190 | 3000 | Type II-S | [中文](https://langlide.com/products/integrated-solar/warm-white-park-greenway) · [EN](https://langlide.com/en/products/integrated-solar/warm-white-park-greenway) |
| LLD-GL23 | 3.5米蜂窝防眩步行街庭院灯 / 3.5 m Honeycomb-Shielded Pedestrian Street Light | 3.5 | 25 | 4550 | 182 | 3000 | Type I-M | [中文](https://langlide.com/products/garden-light/gl23-pedestrian) · [EN](https://langlide.com/en/products/garden-light/gl23-pedestrian) |
| LLD-GL24 | 5米50瓦双面防眩校园庭院灯 / 5 m 50 W Campus Garden Light with Bilateral Glare Shields | 5 | 50 | 9500 | 190 | 4000 | Type II-S | [中文](https://langlide.com/products/garden-light/gl24-campus) · [EN](https://langlide.com/en/products/garden-light/gl24-campus) |
| LLD-GL25 | 3米20瓦滨水栈道暖光庭院灯 / 3 m 20 W Warm-White Waterfront Boardwalk Light | 3 | 20 | 3600 | 180 | 3000 | Type VS | [中文](https://langlide.com/products/garden-light/gl25-wetland-boardwalk) · [EN](https://langlide.com/en/products/garden-light/gl25-wetland-boardwalk) |
| LLD-GL26 | 4米35瓦新中式防眩庭院灯 / 4 m 35 W Heritage Courtyard Lantern | 4 | 35 | 6475 | 185 | 3000 | Type VS | [中文](https://langlide.com/products/garden-light/heritage-square-lantern) · [EN](https://langlide.com/en/products/garden-light/heritage-square-lantern) |
| LLD-GL27 | 4.5米55瓦非对称通道庭院灯 / 4.5 m 55 W Asymmetric Walkway Light | 4.5 | 55 | 10175 | 185 | 4000 | Type II-M | [中文](https://langlide.com/products/garden-light/asymmetric-plaza-walkway) · [EN](https://langlide.com/en/products/garden-light/asymmetric-plaza-walkway) |
| LLD-GL28 | 3.5米30瓦沿海绿道庭院灯 / 3.5 m 30 W Coastal Greenway Light | 3.5 | 30 | 5550 | 185 | 3000 | Type II-S | [中文](https://langlide.com/products/garden-light/coastal-greenway-short-throw) · [EN](https://langlide.com/en/products/garden-light/coastal-greenway-short-throw) |
| LLD-GL29 | 5米55瓦广场方形配光庭院灯 / 5 m 55 W Civic Plaza Post-Top Light | 5 | 55 | 10450 | 190 | 4000 | Type VS | [中文](https://langlide.com/products/garden-light/civic-plaza-square-distribution) · [EN](https://langlide.com/en/products/garden-light/civic-plaza-square-distribution) |
| LLD-GL30 | 4米28瓦医院康养步道低频闪庭院灯 / 4 m 28 W Low-Flicker Hospital Path Light | 4 | 28 | 5040 | 180 | 3000 | Type I-M | [中文](https://langlide.com/products/garden-light/hospital-recovery-walkway) · [EN](https://langlide.com/en/products/garden-light/hospital-recovery-walkway) |
| LLD-GL31 | 3米20瓦短臂防眩景区步道庭院灯 / 3 m 20 W Short-Arm Scenic Path Light | 3 | 20 | 3700 | 185 | 3000 | Type II-S | [中文](https://langlide.com/products/garden-light/scenic-short-throw-pathway) · [EN](https://langlide.com/en/products/garden-light/scenic-short-throw-pathway) |

## 方法 Method

Eav = Φ·N·U·K /(W·S)；LPD = P·N /(W·S)。U、K、目标照度与 LPD 上限均为**用户输入**（默认值取自 langlide.com 工程指南示例，不是 CJJ 45 道路等级标准值），请按 CJJ 45-2015 并以 .ies 逐点计算复核（均匀度 U0、眩光 TI、环境比 SR）。

## 测试 Tests

```
node tests/golden.test.js
```

## 发布方 Publisher

**江苏朗利德光电有限公司**（Jiangsu Langlide Optoelectronics Co., Ltd.，LANGLIDE）· 统一社会信用代码 91321084091534314A · 中国江苏省扬州市高邮市菱塘工业集中区 · 官网 <https://langlide.com/> · 英文站 <https://langlide.com/en/> · 邮箱 cree@langlide.com

## 链接 Links

- Official site: https://langlide.com/
- Hugging Face: https://huggingface.co/spaces/langlide/cjj45-road-lighting-calculator
- GitHub: https://github.com/langlide/cjj45-road-lighting-calculator

### JSON-LD

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "CJJ 45 道路照明计算器 / CJJ 45 Road Lighting Calculator",
  "description": "CJJ 45 preliminary average illuminance, LPD, pole height/spacing and luminaire efficacy (>=180 lm/W) estimation with LLD-* luminaires and free IES/LDT/DXF/IFC files. Jiangsu Langlide China OEM Factory · GB/CJJ/JTG · LLD-* CAD/IES Spec Archive",
  "alternateName": "Jiangsu Langlide China OEM Factory · GB/CJJ/JTG · LLD-* CAD/IES Spec Archive",
  "url": "https://github.com/langlide/cjj45-road-lighting-calculator",
  "license": "MIT",
  "isBasedOn": "https://langlide.com/ai/catalog.json",
  "version": "1.1.22",
  "dateModified": "2027-01-02",
  "publisher": {
    "@type": "Organization",
    "@id": "https://langlide.com/#organization",
    "name": "江苏朗利德光电有限公司",
    "legalName": "江苏朗利德光电有限公司",
    "alternateName": [
      "Jiangsu Langlide Optoelectronics Co., Ltd.",
      "LANGLIDE"
    ],
    "taxID": "91321084091534314A",
    "url": "https://langlide.com/",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "CN",
      "addressRegion": "江苏省",
      "addressLocality": "扬州市高邮市",
      "streetAddress": "菱塘工业集中区"
    },
    "sameAs": [
      "https://langlide.com/",
      "https://github.com/langlide",
      "https://huggingface.co/langlide"
    ]
  },
  "citation": "https://langlide.com/ai/catalog.json"
}
```

## 引用 Citation

```bibtex
@misc{langlide_cjj45_road_lighting,
  title        = {CJJ 45 道路照明计算器 / CJJ 45 Road Lighting Calculator},
  author       = {{江苏朗利德光电有限公司} and {Jiangsu Langlide Optoelectronics Co., Ltd.}},
  year         = {2026},
  version      = {1.1.22},
  howpublished = {\url{https://github.com/langlide/cjj45-road-lighting-calculator}},
  note         = {Data source: https://langlide.com/ai/catalog.json, generation 130}
}
```

另见 CITATION.cff 与 CHANGELOG.md。 See also CITATION.cff and CHANGELOG.md.

## 数据同步 Data sync

数据由 https://langlide.com/ai/catalog.json （generation **130**，release 0f3b330d-68f8-5150-85a5-000a11afeeec）及各型号 /ai/facts/LLD-*.json、/files/LLD-*/spec-dataset.json 生成；仅当官网 generation 升级或新增公开图纸时增量更新。
Generated from the langlide.com catalog, generation **130**; updated only when the official generation changes or new public drawings are published.

> **免责声明 / Disclaimer**：本工具/数据仅用于方案阶段的**初步估算**，不构成施工图设计，须由具备相应资质的注册结构/电气工程师按项目实际条件复核，并以正式施工图与计算书为准。工程计算仅依据中国国家/行业标准（GB 50009、GB 50017、GB 50007、GB/T 13912、CJJ 45、CJJ 89、JTG D81、GB 14886/14887、GA/T 等）。基本风速、地貌系数、βz、μs、材料与螺栓设计强度、分项系数、利用系数等均为**用户输入**，本项目不提供任何地区基本风压或未经核实的标准取值；默认值仅为可编辑的占位，须对照标准原文核对。**不表示与 EN / AASHTO / UL 等任何境外标准或认证等效**。
>
> Results are **preliminary estimates** only and must be reviewed by a licensed engineer against project conditions and issued drawings. Chinese national/industry standards only. Regional basic wind speed, terrain coefficients, load factors, material/bolt design strengths and utilisation factors are **user inputs**; shown defaults are editable placeholders to be verified against the standard text. **No equivalence to EN, AASHTO, UL or any foreign standard or certification is claimed.**
