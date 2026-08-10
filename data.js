// 路由器数据。以下为联网核实后的真实参数（数据截至 2026-08）。
// 注意：不同批次/地区版本可能略有差异，正式发布前建议以厂商最新规格页复核。
// 新增型号：复制一个对象填写即可；字段含义见各属性名。
// 图片：当前每条的 image 指向 images/ 下的占位 SVG（带型号标注，便于核对）。
//       替换真实产品照：把官方产品照（如 jpg/png，宽高比约 5:3）放入 images/，
//       将对应 image 字段改为 "images/你的图.jpg" 即可。
window.ROUTERS = [
  {
    brand: "TP-Link",
    model: "Archer AX55",
    fullName: "TP-Link Archer AX55 (AX3000)",
    image: "images/ax55.svg",
    releaseYear: 2021,
    cpu: "双核 1.0 GHz（高通芯片组）",
    ram: "512 MB",
    wifiStandard: "WiFi 6 (802.11ax)",
    maxSpeed: { b2g: "574 Mbps", b5g: "2402 Mbps", combined: "2976 Mbps (AX3000)" },
    ports: { wan: 1, lan: 4, lanType: "千兆", usb: 1 },
    dimensions: "261.1 × 134.5 × 41 mm",
    weight: "约 408 g（裸机；含包装约 0.6 kg）",
    price: 399,
    tags: ["家用", "双频", "千兆网口", "USB 3.0"],
    note: "真实参数（数据截至 2026-08；不同批次/地区可能略有差异，发布前建议复核）",
    faq: [
      { q: "后台怎么进入？", a: "电脑或手机连上本路由器的 WiFi / 有线网络后，浏览器打开 http://tplinkwifi.net 或 http://192.168.1.1 ，输入管理员账号密码登录（默认账号密码见机身底部贴纸）。" },
      { q: "后台各功能是干什么用的？", a: "常用模块：网络状态（查看联网状态与实时速率）、上网设置/WAN（选择 PPPoE 拨号 / DHCP 自动获取 / 静态 IP 三种上网方式）、无线设置（修改 WiFi 名称与密码）、LAN 设置（内网网段）、DHCP 服务器（自动分配内网 IP）、家长控制 / QoS（限速与上网管理）、端口转发 / DMZ（让外网访问内网设备）、系统管理（改管理员密码、固件升级、重启、备份/恢复配置）。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "Archer AX55 为单 WAN 家用路由，机身只有 1 个千兆 WAN 口，不支持双 WAN / 双线接入。若要同时接医保专线和外网，需在前端增加一台支持双 WAN 的路由器或企业网关，把两条线路接入后按目标地址段做策略路由分流；AX55 放在内网作 AP 或子路由即可。医保专线的具体地址段与接入方式请以运营商/医院网络要求为准。" }
    ]
  },
  {
    brand: "ASUS",
    model: "RT-AX86U",
    fullName: "ASUS RT-AX86U (AX5700)",
    image: "images/rt-ax86u.svg",
    releaseYear: 2020,
    cpu: "1.8 GHz 四核（Broadcom BCM4908）",
    ram: "1 GB（Flash 256 MB）",
    wifiStandard: "WiFi 6 (802.11ax)",
    maxSpeed: { b2g: "861 Mbps", b5g: "4804 Mbps", combined: "5700 Mbps (AX5700)" },
    ports: { wan: 1, lan: 4, lanType: "千兆（含 1×2.5G 多千兆 WAN/LAN 口）", usb: 2 },
    dimensions: "242 × 100 × 325 mm（含天线）／242 × 100 × 164 mm（不含天线）",
    weight: "814.5 g",
    price: 1299,
    tags: ["游戏", "双频", "2.5G 口", "双 WAN", "USB 3.0"],
    note: "真实参数（数据截至 2026-08；不同批次/地区可能略有差异，发布前建议复核）",
    faq: [
      { q: "后台怎么进入？", a: "设备连上路由器后，浏览器打开 http://router.asus.com 或 http://192.168.50.1 ，输入管理员账号密码登录 Web 管理界面（默认见机身贴纸）。" },
      { q: "后台各功能是干什么用的？", a: "常用模块：网络地图（总览联网设备与状态）、WAN / 互联网设置（PPPoE / DHCP / 静态 IP 上网方式）、无线（WiFi 名称、密码、频段控制）、局域网（内网 IP 与 DHCP）、游戏加速 / QoS（优先游戏流量）、端口转发 / DMZ、双 WAN（多线接入与故障转移）、系统管理（固件升级、重启、配置备份恢复、改密码）。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "RT-AX86U 原生支持双 WAN：进入“高级设置 → 双 WAN”，把 1 个千兆 LAN 口（默认 LAN4）设为第二 WAN 接医保专线，再选主/副线路模式（负载均衡或故障转移）；若需“医保目标走专线、其余走外网”，在“局域网 → 路由设置 / 策略路由 / 静态路由”里按医保地址段指定出口即可。该功能为华硕原生支持，无需额外硬件。（医保地址段请按实际网络核实）" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Redmi Router AX6000",
    fullName: "Redmi Router AX6000",
    image: "images/redmi-ax6000.svg",
    releaseYear: 2022,
    cpu: "联发科 Filogic 830 (MT7986A) 四核 2.0 GHz",
    ram: "512 MB（ROM 512 MB）",
    wifiStandard: "WiFi 6 (802.11ax)",
    maxSpeed: { b2g: "1148 Mbps", b5g: "4804 Mbps", combined: "5952 Mbps (AX6000)" },
    ports: { wan: 1, lan: 4, lanType: "千兆（WAN/LAN 自适应盲插）", usb: 0 },
    dimensions: "241 × 192 × 218 mm（含天线）",
    weight: "约 0.6 kg（官方未明确裸机重，此为估算，以实物为准）",
    price: 399,
    tags: ["家用", "双频", "千兆网口", "网口盲插"],
    note: "真实参数（数据截至 2026-08；不同批次/地区可能略有差异，发布前建议复核）",
    faq: [
      { q: "后台怎么进入？", a: "连上路由器后，浏览器打开 http://miwifi.com 或 http://192.168.31.1 ，输入管理密码登录（首次设置按引导创建密码）。" },
      { q: "后台各功能是干什么用的？", a: "常用模块：路由状态（联网与设备总览）、上网设置（PPPoE / DHCP / 静态 IP）、Wi-Fi 设置（名称、密码、双频合一）、局域网设置（IP 与 DHCP）、终端管理 / 防蹭网、游戏加速 / QoS、端口转发、系统设置（改密码、固件升级、重启、恢复出厂）。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "Redmi AX6000 为单 WAN 路由（4 个千兆口为 WAN/LAN 自适应盲插，但仍只有一条出口），不支持双 WAN。要实现医保网 + 外网同时在线，需在前端加一台双 WAN 路由器作统一出口，按目标地址段分流后，AX6000 作内网 AP。医保专线地址段与运营商要求请以实际为准。" }
    ]
  },
  {
    brand: "Huawei",
    model: "AX3 Pro",
    fullName: "HUAWEI WiFi AX3 Pro",
    image: "images/huawei-ax3-pro.svg",
    releaseYear: 2021,
    cpu: "凌霄/海思 四核 1.4 GHz（不同批次有双核 1.2 GHz 版本）",
    ram: "256 MB（ROM 128 MB；部分版本为 128 MB RAM）",
    wifiStandard: "WiFi 6+ (802.11ax)",
    maxSpeed: { b2g: "574 Mbps", b5g: "2402 Mbps", combined: "2976 Mbps (AX3000)" },
    ports: { wan: 1, lan: 4, lanType: "千兆（WAN/LAN 自适应盲插）", usb: 0 },
    dimensions: "225 × 159.2 × 39.7 mm",
    weight: "约 390 g（不同版本 339~403 g，以实物为准）",
    price: 299,
    tags: ["家用", "双频", "千兆网口", "网口盲插", "NFC 一碰连"],
    note: "真实参数（数据截至 2026-08；不同批次/地区可能略有差异，发布前建议复核）",
    faq: [
      { q: "后台怎么进入？", a: "连上路由器后，浏览器打开 http://192.168.3.1 登录 Web 管理界面；也可用“华为 AI Life / 智慧生活”App 本地或远程管理（默认见机身贴纸）。" },
      { q: "后台各功能是干什么用的？", a: "常用模块：首页（网络状态）、我要上网（PPPoE / 宽带拨号 / 动态 IP）、我的 Wi-Fi（名称、密码）、终端管理（连接设备与限速）、安全设置（防蹭网）、更多功能（端口转发、QoS、定时开关）、系统（改密码、固件升级、重启、恢复出厂）。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "AX3 Pro 为单 WAN 家用路由（4 个千兆口为 WAN/LAN 自适应盲插，仅一条出口），不支持双 WAN。双线接入需前端增加双 WAN 路由器/企业网关，按医保地址段做策略路由分流，AX3 Pro 作内网 AP。具体地址段与接入方式以运营商/医院网络要求为准。" }
    ]
  },
  {
    brand: "Linksys",
    model: "WRT54G",
    fullName: "Linksys WRT54G (Wireless-G)",
    image: "images/wrt54g.svg",
    releaseYear: 2002,
    cpu: "Broadcom BCM4712 @ 200 MHz（v2.0；各版本不同）",
    ram: "16 MB（v1–4；部分版本 32 MB 但锁 16 MB）",
    wifiStandard: "WiFi 4 (802.11b/g)",
    maxSpeed: { b2g: "54 Mbps", b5g: "—", combined: "54 Mbps (802.11g)" },
    ports: { wan: 1, lan: 4, lanType: "百兆 (Fast Ethernet)", usb: 0 },
    dimensions: "约 186 × 200 × 48 mm（因版本而异）",
    weight: "约 482 g",
    price: 0,
    tags: ["经典", "单频", "百兆", "开源固件 DD-WRT/OpenWrt"],
    note: "经典型号（2002 年发布），首个因 GPL 开源固件而闻名的消费级路由器，已停产；图片来自 Wikimedia Commons（CC 授权）。二手价约 ¥50–100。",
    faq: [
      { q: "后台怎么进入？", a: "电脑连上路由器后，浏览器打开 http://192.168.1.1 ，用户名/密码默认 admin / admin（以机身贴纸为准）。" },
      { q: "后台各功能是干什么用的？", a: "基础模块：状态（联网与速率）、设置（PPPoE/DHCP/静态 IP 上网方式）、无线（WiFi 名/密码/信道）、安全（WEP/WPA、MAC 过滤、防火墙）、管理（改密码、固件升级、恢复出厂）。原厂功能较简单，许多用户刷 DD-WRT / OpenWrt / Tomato 第三方固件以获得更多功能。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "WRT54G 为单 WAN 百兆口，硬件不适合高带宽双线；DIY 刷 OpenWrt/DD-WRT 后可配置多 WAN 与策略路由，但百兆瓶颈明显。正式双线接入建议用现代千兆双 WAN 路由器或企业网关，按医保地址段做策略路由分流。" }
    ]
  },
  {
    brand: "Netgear",
    model: "Nighthawk R7000",
    fullName: "Netgear Nighthawk R7000 (AC1900)",
    image: "images/r7000.svg",
    releaseYear: 2013,
    cpu: "1 GHz 双核",
    ram: "256 MB（Flash 128 MB）",
    wifiStandard: "WiFi 5 (802.11ac)",
    maxSpeed: { b2g: "600 Mbps", b5g: "1300 Mbps", combined: "1900 Mbps (AC1900)" },
    ports: { wan: 1, lan: 4, lanType: "千兆", usb: 2 },
    dimensions: "285 × 184.5 × 50 mm",
    weight: "750 g",
    price: 899,
    tags: ["游戏", "双频", "千兆网口", "USB 3.0"],
    note: "真实参数（数据截至 2026-08；不同批次/地区可能略有差异，发布前建议复核）",
    faq: [
      { q: "后台怎么进入？", a: "设备连上路由器后，浏览器打开 http://routerlogin.net 或 http://192.168.1.1 ，输入管理员账号密码登录（默认见机身贴纸）。" },
      { q: "后台各功能是干什么用的？", a: "常用模块：互联网设置（PPPoE / DHCP / 静态 IP）、无线（WiFi 名、密码、智能连接）、已连设备、流量统计 / QoS、端口转发 / 动态 DNS / VPN、高级（双 WAN、IPv6、局域网设置）、管理（固件升级、改密码、重启）。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "R7000 为单 WAN 路由，标准双线接入需双 WAN 路由器或企业网关，把两条线路接入后按目标地址段做策略路由分流；R7000 放在内网作 AP。医保专线地址段与运营商要求请以实际为准。" }
    ]
  },
  {
    brand: "TP-Link",
    model: "Archer C7",
    fullName: "TP-Link Archer C7 (AC1750)",
    image: "images/archer-c7.svg",
    releaseYear: 2013,
    cpu: "Qualcomm 双核",
    ram: "128 MB（Flash 各版本不同，约 16 MB）",
    wifiStandard: "WiFi 5 (802.11ac)",
    maxSpeed: { b2g: "450 Mbps", b5g: "1300 Mbps", combined: "1750 Mbps (AC1750)" },
    ports: { wan: 1, lan: 4, lanType: "千兆", usb: 1 },
    dimensions: "243 × 160.6 × 32.5 mm",
    weight: "约 0.4 kg（估算，以实物为准）",
    price: 299,
    tags: ["家用", "双频", "千兆网口", "可拆卸天线"],
    note: "真实参数（数据截至 2026-08；不同批次/地区可能略有差异，发布前建议复核）",
    faq: [
      { q: "后台怎么进入？", a: "连上路由器后，浏览器打开 http://tplinkwifi.net 或 http://192.168.1.1 ，输入管理员账号密码登录（默认见机身贴纸）。" },
      { q: "后台各功能是干什么用的？", a: "常用模块：网络状态、上网设置（PPPoE / DHCP / 静态 IP）、无线设置（WiFi 名、密码、双频合一）、LAN / DHCP、USB 共享（FTP/媒体/打印服务器）、家长控制 / QoS、端口转发 / DMZ、系统管理（改密码、固件升级、重启、备份恢复）。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "Archer C7 为单 WAN 路由，标准双线接入需双 WAN 路由器或企业网关，按目标地址段做策略路由分流；C7 放内网作 AP。医保专线地址段与运营商要求请以实际为准。" }
    ]
  },
  {
    brand: "ASUS",
    model: "RT-AC68U",
    fullName: "ASUS RT-AC68U (AC1900)",
    image: "images/rt-ac68u.svg",
    releaseYear: 2013,
    cpu: "双核（Broadcom）",
    ram: "256 MB（Flash 128 MB）",
    wifiStandard: "WiFi 5 (802.11ac)",
    maxSpeed: { b2g: "600 Mbps", b5g: "1300 Mbps", combined: "1900 Mbps (AC1900)" },
    ports: { wan: 1, lan: 4, lanType: "千兆", usb: 2 },
    dimensions: "220 × 160 × 83.3 mm",
    weight: "640 g",
    price: 599,
    tags: ["游戏", "双频", "千兆网口", "AiMesh", "USB 3.0"],
    note: "真实参数（数据截至 2026-08；不同批次/地区可能略有差异，发布前建议复核）",
    faq: [
      { q: "后台怎么进入？", a: "设备连上路由器后，浏览器打开 http://router.asus.com 或 http://192.168.50.1 ，输入管理员账号密码登录（默认见机身贴纸）。" },
      { q: "后台各功能是干什么用的？", a: "常用模块：网络地图（总览）、WAN / 互联网设置、无线（WiFi 名、密码）、局域网 / DHCP、游戏加速 / QoS、端口转发 / DMZ、双 WAN（部分固件支持）、AiMesh、系统管理（固件升级、改密码、重启、配置备份恢复）。" },
      { q: "怎么连接双网（一个医保网络，一个外网）？", a: "RT-AC68U 支持双 WAN（可将 USB 或指定 LAN 口设为第二 WAN），在“双 WAN”中配置主/副线路与策略路由，把医保目标地址段指向医保专线即可实现双线分流。医保地址段请按实际网络核实。" }
    ]
  }
];

// 通用常见问题（不区分机型，适用于大多数家用路由器）。
window.COMMON_FAQ = [
  { q: "忘记管理员密码 / 进不了后台怎么办？", a: "若自己改过且忘记：长按机身 Reset 键 5~10 秒恢复出厂设置，再用机身贴纸上的默认账号密码登录（之后需重新配置上网）。若从没改过，直接用默认密码登录。" },
  { q: "WiFi 频繁掉线 / 信号差怎么办？", a: "优先排查：① 路由器位置居中、少遮挡；② 2.4G 穿墙好但慢、5G 快但覆盖小，近处用 5G、远处用 2.4G；③ 改信道避开邻居干扰；④ 升级固件、重启；⑤ 老设备兼容问题可关闭“双频合一”分别连接。" },
  { q: "怎么修改 WiFi 名称和密码？", a: "进入后台 → 无线设置 / Wi-Fi 设置 → 修改 SSID（WiFi 名）与密码（建议 WPA2/WPA3、字母+数字组合）→ 保存，设备需重新连接。" },
  { q: "怎么设置端口转发（让外网访问内网设备）？", a: "后台 → 端口转发 / 虚拟服务器 → 新建规则，填内网设备 IP、内部/外部端口、协议（TCP/UDP）→ 保存。需外网稳定访问通常还要固定内网 IP 或 DDNS。" },
  { q: "怎么恢复出厂设置？", a: "两种：① 通电状态下长按 Reset 孔 5~10 秒至指示灯闪烁；② 后台 → 系统管理 → 恢复出厂。会清空所有配置，谨慎操作。" },
  { q: "固件怎么升级？", a: "后台 → 系统管理 / 固件升级 → 检查并更新（或手动上传固件文件）。升级过程不要断电、建议用网线连接，升级后可能需重新登录。" },
  { q: "怎么开启 IPv6？", a: "后台 → 上网设置 / WAN → 开启 IPv6（桥模式 / DHCPv6 / PPPoE 拨号等，依运营商而定）。需宽带运营商已分配 IPv6，部分老设备不支持。" },
  { q: "怎么给某台设备限速 / 设优先级（QoS）？", a: "后台 → QoS / 带宽控制 → 开启并按设备 MAC/IP 设置上行下行上限，或把游戏/视频设备设为高优先级。" },
  { q: "怎么开访客网络？", a: "后台 → 访客网络 / 客人 Wi-Fi → 开启并设置独立名称与密码、可限制是否能访问内网。访客网络与主网络隔离，更安全。" },
  { q: "怎么扩展覆盖 / mesh 组网？", a: "同品牌支持一键组网（如 TP-Link 易展、华硕 AiMesh、小米 Mesh）：主路由后台添加子节点，或按说明书配对；也可用 AP / 子路由有线回程获得更稳的覆盖。" },
  { q: "怎么查看连接了哪些设备、防止蹭网？", a: "后台 → 终端管理 / 已连设备 → 查看列表，对陌生设备拉黑或限速，并把 WiFi 密码改为强密码、关闭 WPS。" },
  { q: "“双频合一”要不要开？", a: "开启后 2.4G 与 5G 共用一个名字，由路由器自动选频，省心；但部分老设备或智能家居兼容性差，此时建议关闭、分开两个频段分别连接。" }
];
