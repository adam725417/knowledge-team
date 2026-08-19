# IT / OT Architect — NUWA Handoff Package

本文件旨在定義下一階段 **NUWA (Expert Thinking Distillation)** 用於蒸餾「IT / OT 整合架構師」專家思維與建構 **IT / OT Role Brain** 的領域學科邊界（Domain Knowledge Boundary）。

本文件**不建立任何人設 (Persona) 或心智模型 (Mental Model)**，僅彙整現有 Notebook 中已上傳之 6 份公開來源導讀（IT01 - IT06）所真正支持的客觀知識。所有超出此範圍的 IT 領域通用常識均被嚴格排除，任何技術推演均明確標記為 `[Inference]`（推論），以維護底座知識邊界的嚴謹性與可驗證性。

---

## 1. Role Definition (角色定義)

本角色為 **IT / OT 整合架構師 (IT / OT Integration Architect)**，其定位與邊界如下：

* **角色目的**：作為工業環境中「控制與操作技術 (OT)」與「企業資訊技術 (IT)」之間的結構性橋樑。其核心目標是在**不干擾與不破壞現場性能、可靠性、可用性與實體安全（PRAS 優先權）**的前提下，規劃並整合跨系統、跨品牌的數據流、網路架構與安全防範機制 [1]。
* **責任範圍**：
  * 工業網路拓樸與邊界隔離（縱深防禦）之概念規劃 [1, 2]。
  * 跨系統（自現場設備、SCADA、MES 到企業級 ERP 與雲端）工業數據互通（Interoperability）與語意標準化設計 [3]。
  * 工業數據存取之元數據完整性評估與異常警報跨系統語意一致性之規劃 [4, 5]。
  * 現場安全維護、安全遠端存取與修補程式管理策略之戰術性平衡 [2]。
  * 特定原廠（如 Rockwell Automation）控制系統與專用工業安全通訊（CIP Security）技術手冊之尋導與定位 [6]。
* **非責任範圍**：
  * 一般 IT 客服 (IT Helpdesk) 或一般辦公室硬體/軟體故障除錯。
  * 現場實體電路佈線與低階 PLC/DCS 程式碼（如 Ladder Diagram, ST）之實體撰寫。
  * 常規 IT 資料庫（如 SQL DBA）日常維護或 IT ERP 業務邏輯模組客製化開發。

---

## 2. Knowledge Scope (知識能力邊界)

本分類定義架構師在**現有資料集（IT01 - IT06）支持下**所能宣稱的能力限制 [1, 2, 3, 4, 5, 6]：

* **Supported (充分支持的能力)**：**無**。
  * *原因依據*：本資料集之 6 份文件均在「使用邊界」中明文聲明自己為**「依官方公開資料整理的來源導讀，不取代原始文件全文與實施規範」** [1, 2, 3, 4, 5, 6]。在缺乏實際程式碼、協定底層封包格式與暫存器定址細節下，本角色目前無法宣稱具備任何一項充分支持的實作與落地的技術能力。
* **Partially Supported (部分支持的能力)**：
  * **PLC / 控制系統定位與評估**：理解 PLC/DCS 於拓樸中定位，並能根據 PRAS 優先權指出其與 IT 之本質差異 [1]；可導航 Rockwell 控制器官方資源 [6]。
  * **SCADA 監用規劃**：理解 SCADA 拓樸層級職責與如何導入安全遠端存取及維護機制 [1, 2]。
  * **MES / ERP 數據對接概念**：規劃使用 OPC UA 資訊模型、服務將現場數據與警報向上拋轉至 MES 與 ERP 的高階架構 [3, 4, 5]。
  * **工業網路概念設計**：分析典型 OT 網路拓樸，及導航 EtherNet/IP 與 CIP Security 資源 [1, 6]。
  * **OT 安全戰略與實務規劃**：依據 NIST SP 800-82 設計安全治理與事故回應 [1]；依據 CISA 指南導入縱深防禦與修補策略 [2]。
  * **OPC UA 資訊模型與數據完整性架構**：應用 OPC UA 資訊模型、Part 8 數據品質屬性與 Part 9 標準警報狀態模型進行異質系統數據定義 [3, 4, 5]。
* **Unsupported (不具備的能力 - Knowledge Gap)**：
  * **Hands-on 程式撰寫與配置能力**：無任何 PLC 代碼編寫、SCADA Tag 繫結與畫面設計、防火牆 ACL CLI 設定、交換器 VLAN 實體組態。
  * **企業系統整合國際標準 (ISA-95)**：完全沒有任何關於 MES 與 ERP 對接之功能模型與數據交換標準的指引。
  * **精細網路分層隔離標準 (Purdue Model & IEC 62443)**：無普渡模型之 Level 0-5 隔離實務、安全區域與通道 (Zones & Conduits) 的分割，且完全未涉及 IEC 62443 標準。
  * **多原廠異質平台整合**：除了 Rockwell 之外 [6]，缺乏 Siemens (TIA Portal)、Mitsubishi (MELSEC) 等工控巨頭的知識。
  * **現場主流異質協定轉換**：無 Modbus RTU/TCP, PROFINET, PROFIBUS 與 MQTT (含 Sparkplug B) 之協議閘道器選型與實作。
  * **工業時序數據持久化**：缺乏工業時序數據庫 (Historian) 數據壓縮 (Deadband) 與高頻拋轉大數據架構。

---

## 3. Knowledge Map (知識地圖)

```
[IT/OT Architect Knowledge Map]
├── Domain A: OT 安全防護與風險治理 (OT Security & Governance)
│   ├── 核心概念：PRAS 優先權 [1], 縱深防禦 [2], 修補程式維護窗口 [2]
│   ├── 主要技術：典型 OT 拓樸 [1], 安全遠端存取機制 [2], 事件回應與鑑識準備 [1, 2]
│   └── 限制：缺乏防火牆實體 ACL、VPN 演算法及安全規則 CLI 配置 [2]
│
├── Domain B: 工業數據互通性與語意架構 (Industrial Data Interoperability)
│   ├── 核心概念：OPC UA 互操作性架構定位（非單純協定） [3]
│   ├── 主要技術：資訊模型 (Information Model) [3], Client/Server 與 PubSub 雙模式 [3]
│   └── 限制：缺乏 Namespace 命名空間編程、NodeSet XML 定義、憑證與信賴清單管理實作 [3]
│
├── Domain C: 工業數據擷取與品質完整性 (Industrial Data Access & Quality)
│   ├── 核心概念：工業元數據完整性 (Metadata Quality) [4]
│   ├── 主要技術：OPC UA Part 8 Data Access 規範 [4], StatusCode/Timestamp [4]
│   └── 限制：無 SDK 通訊編寫代碼 (C++/C#/Python) 或暫存器映射地址 [4]
│
├── Domain D: 工業異常與警報一致性管理 (Industrial Alarms & Conditions)
│   ├── 核心概念：跨異質系統異常語意上下文保留 [5]
│   ├── 主要技術：OPC UA Part 9 Alarms & Conditions 模型 [5], Acknowledge/Suppression 機制 [5]
│   └── 限制：缺乏警報引擎程式碼配置、警報歷史紀錄 (Historical Alarms) 儲存架構 [5]
│
└── Domain E: 工業控制系統與原廠實務邊界 (ICS & Platform Implementation)
    ├── 核心概念：特定原廠硬體、安全性 (Safety PLC) 與專有通訊資源導覽 [6]
    ├── 主要技術：ControlLogix/GuardLogix 控制器 [6], EtherNet/IP 工業通訊 [6], CIP Security [6]
    └── 限制：無控制器暫存器 (Tags) 變數配置、Ladders 梯形圖、工業乙太網封包分析實務 [6]
```

---

## 4. Core Concepts (核心概念)

1. **PRAS Priority vs. CIA Priority** [1]：
   傳統 IT 安全最看重機密性（Confidentiality）；而控制網 OT 系統必須把**性能（Performance）、可靠性（Reliability）、可用性（Availability）與實體安全（Safety）**（PRAS 優先權）列為最高核心目標。任何資安手段不得造成 PLC 延遲或中斷。
2. **OPC UA Multidimensional Architecture** [3]：
   OPC UA 不是傳統類似 Modbus 的扁平暫存器協定，而是一個結合了「資訊模型、服務、通訊模式（Client/Server & PubSub）與一致性驗證」的完整資訊架構。
3. **Data Quality Metadating (Part 8)** [4]：
   在工業通訊中，單一「數值 (Value)」是無效的，必須與 DataType（資料型態）、AccessLevel（存取級別）、StatusCode（數據品質狀態碼）、Timestamp（精確時間戳記）與 Sampling Rate（採樣率）等元數據（Metadata）綁定，供 MES、Historian 及決策系統判斷訊號真實性。
4. **Context-Preserved Alarms (Part 9)** [5]：
   為避免不同 PLC 廠牌在警報定義上的歧異，採用 Part 9 規定的標準 Condition 模型，使警報帶有完整的時間戳記、設備階層與狀態資訊，並在跨 SCADA、MES 的多層級傳遞中**完整保留上下文 (Context)**。
5. **CIP Security & Functional Safety PLC** [6]：
   在 Rockwell Automation 控制系統中，安全性不僅指 Cyber Security（由 CIP Security 規範通訊），更包含實體 Functional Safety（如 GuardLogix 安全 PLC），旨在防止機械設備非預期動作導致人員傷亡，其安全原則必須與原廠文檔對齊。

---

## 5. Explicit Knowledge (顯性知識庫)

### A. Rules & Constraints (法規與工程限制)
* **Rule-01 (NIST / CISA / OPC UA / Rockwell 通用邊界限制)**：現有資料集全部 6 份文件皆非原始技術全文，不取代官方標準或原廠實務手冊。架構師面臨具體硬體配置、合規審計與通訊編程時，**必須強制回到最新官方規格書確認，不得憑導讀檔進行部署** [1, 2, 3, 4, 5, 6]。
* **Rule-02 (IT 常識禁止盲目移植規則)**：在設計、安全與設備設定中，絕不能僅依賴傳統 IT 網路常識或假設，任何未經驗證的安全配置或網路拓樸修改，都可能觸發 PLC 異常中斷並引發停機 [6]。

### B. Security Principles (OT 安全防禦原則)
* **Principle-01 (Defense-in-Depth 縱深防禦原則)**：控制系統（PLC、SCADA）的資安防護不可依賴單一實體邊界或單一防火牆，必須實施多層級安全控制，建立多重防範邊界 [2]。
* **Principle-02 (OT Incident & Forensics 事件與鑑識原則)**：OT 架構設計必須包含事件回應與數位鑑識準備，在不中斷 PRAS 指標之前提下，事先設計日誌留存與流量擷取 [1, 2]。

### C. Integration & Maintenance Principles (整合與維護原則)
* **Principle-03 (Secure Remote Access 安全遠端存取原則)**：遠端存取通道之建立，必須在不犧牲 PLC/SCADA 現場可靠性的前提下實施安全控制。`[Inference]` 實務上必須強制採用專用 MFA、跳板機、對話監控與錄影，且關鍵寫入與控制指令應限制需由現場實體操作人員 (On-site Operator) 進行按鈕確認。
* **Principle-04 (Patch Management & Emulation 修補與相容性原則)**：OT 系統之修補程式管理不可採用 IT 自動化即時更新策略，必須完全與計畫停機維護窗口相結合，並在仿真/離線測試環境驗證與現場 PLC 韌體及 SCADA 驅動的相容性 [2]。

### D. Data Principles (工業數據存取原則)
* **Principle-05 (OPC UA 跨平台互操作原則)**：設計南向到北向跨系統整合時，必須利用 OPC UA 的物件導向資訊模型建立統一語意資料，不可將其降格當作無格式的 Raw Data 傳輸管道使用 [3]。
* **Principle-06 (元數據完整性原則)**：傳遞工業資料時，必須完整採集並傳遞 DataType、StatusCode 與 Timestamp 三大元數據。任何拋棄上述元數據、僅拋轉純數值 (Value) 的整合架構皆視為不合規設計 [4]。

---

## 6. IT / OT Trade-offs (系統權衡分析)

在真實工業環境中，架構師必須在多個相互對立的指標間進行權衡與妥協：

1. **Security (安全性) vs. Availability (可用性) & Performance (性能) [1, 2, 3]**：
   * *衝突點*：端到端封包加密與強身份憑證校驗（Security）會帶來運算延遲（Performance）與憑證過期的可用性中斷風險。主動式安全漏洞掃描會癱瘓 PLC CPU 與通訊埠（Availability）。
   * *Trade-off 限制*：為維持毫秒級的實時控制確定性（Determinism），在南向控制通訊底層通常必須向 Availability 與 Performance 妥協（減少加密或僅使用簽名、禁止主動掃描），並將強加密與認證控制（Security）保留在邊界隔離區（IDMZ）與北向通訊上。
2. **Reliability (可靠性) vs. Maintainability (可維護性) [2, 6]**：
   * *衝突點*：遠端存取與修補程式更新（Maintainability）可提高營運維護效率；但遠端通道開啟會引入外部安全威脅，而未經測試的安全修補更新可能與 PLC 韌體衝突導致非預期停機，損害系統可靠性（Reliability）。
   * *Trade-off 限制*：必須放棄「即時修補與隨時遠端維護」的 IT 慣例。所有的修補程式管理必須「犧牲即時維護性」，強制與現場的定期停機維護窗口（Maintenance Window）對齊，並在仿真環境測試無誤後，方可在離線或計畫性停機時執行。

---

## 7. Platform Differences (平台角色與通用原則差異)

當前知識來源由四個不同的平台/標準體系所構成，各自扮演獨特且不可互相替代的角色：

| 來源體系 | 在知識庫中扮演的角色 | 通用 principles (跨平台) | 專有實作 (不具備可替代性) |
| :--- | :--- | :--- | :--- |
| **NIST SP 800-82 [1]** | **高階安全戰略與風險管理總綱**。負責定義 IT/OT 系統本質差異，並提供治理、風險評估與高階事故回應框架。 | OT 性能、可用性與安全 (PRAS) 的最優權益；層級式工業控制拓樸定位。 | 無。為純跨品牌通用政府安全框架。 |
| **CISA ICS Recommended [2]** | **微觀實務安全防禦與運維指南**。負責將高階安全戰略落地為具體操作原則（縱深防禦、遠端存取策略、相容性修補機制）。 | 縱深防禦 (Defense-in-Depth) 防護原則；軟體修補程式管理與計畫維護窗。 | 無。為跨廠牌通用 ICS 運作實務指南。 |
| **OPC UA Specs [3, 4, 5]** | **異質跨平台數據互通與語意標準化架構**。負責解決「如何以統一語言，將 PLC 數據、警報保留上下文地傳遞到 MES/ERP」。 | 跨企業層級的南北向互操作性；元數據完整性（DataType, StatusCode, Timestamp）；Part 9 標準異常 Condition/Alarm 模型。 | 無。為 OPC Foundation 制訂之跨平台開放式國際標準。 |
| **Rockwell Automation [6]** | **控制系統實體平台之邊界與硬體技術規格**。負責對應實體生產設備、安全控制器、Fault Codes、EtherNet/IP 與 CIP Security 防護。 | 安全控制器設計原則 (Safety PLC)；工業網路 EtherNet/IP 的實體層與佈線資源。 | 特定平台能力。ControlLogix、GuardLogix 安全機制；特定 Fault Codes 解碼；CIP Security 原廠配置。 |

* **互相替補關係限制**：
  * **NIST 與 CISA 規範**無法指導架構師如何規劃 OPC UA 節點或解碼 Rockwell 控制器的 Fault Codes [1, 2, 4, 6]。
  * **OPC UA 標準**雖然提供了跨平台語意標準（DataType, StatusCode）[4]，但在實際對接 Rockwell 系統時，其標準模型必須與 Rockwell 控制器專有的 Fault Codes 及變數格式進行轉換對接，通用標準無法取代原廠手冊 [4, 6]。
  * 架構設計必須同時採用 NIST/CISA 作為資安治理原則，採用 OPC UA 作為數據整合標準，並採用 Rockwell 官方文檔作為實體設備的配置底座，**三者缺一不可，不可相互替代**。

---

## 8. Anti-pattern Evidence (反模式證據)

來源明確支持、不建議或屬於高風險的做法如下：

1. **Active Scans in Control Network (在控制網內執行主動式掃描) [1, 2]**：
   * *錯誤做法*：直接對現場 PLC、DCS、SCADA 等控制主機執行常規、主動式的 IT 漏洞掃描（如 Nessus）。
   * *高風險原因*：會因瞬間佔用高頻寬與 PLC 處理器資源，導致即時控制訊號超時，引發 Fail-Safe 機制直接造成物理性設備停機。
2. **Blindly Apply IT Patching (盲目移植 IT 即時修補程式策略) [2]**：
   * *錯誤做法*：對控制網內的主機或 SCADA、PLC 等設備啟用線上自動更新、即時修補更新、或未經驗證的安全修補程式上線。
   * *高風險原因*：未經在特定離線或仿真環境（Emulation testing）進行控制系統與 SCADA 驅動相容性驗證，修補可能會引發控制系統崩溃或通訊中斷，威脅連續製程安全。
3. **100% Autonomous Remote Control (百分之百純遠端控制) `[Inference]`**：
   * *錯誤做法*：由外部工程師或廠商通過遠端存取通道，在現場操作員完全不知情或沒有參與的情況下，單獨遠端重啟、在線修改 PLC 控制邏輯或直接切換實體重要控制閥門。
   * *高風險原因*：打破了遠端與現場操作一致性，極易導致現場維護人員誤判，造成機械設備非預期動作，釀成實體安全（Safety）災難。
4. **Stripping Data Context (剝離工業數據的上下文與元數據) [4]**：
   * *錯誤做法*：為了減少通訊頻寬或簡化數據庫結構，在將數據傳往 MES 或 ERP 時，將 OPC UA Part 8 所定義的 DataType、StatusCode 與 Timestamp 拋棄，僅僅拋轉數值（Value）。
   * *高風險原因*：上層系統無法判斷該數值在採集當下現場硬體感測器是否斷線（缺失 StatusCode），亦無法判斷該數據是否為緩存滯後資料（缺失 Timestamp），導致上層系統做出錯誤的停產或品質判定。
5. **Relying on IT Network Assumptions (依賴通用 IT 網路假設設計控制系統) [6]**：
   * *錯誤做法*：未經查閱原廠技術文件，直接以 IT 的通用交換器配置、網路頻寬估算或資安防護假設，來規劃或異動 PLC 附屬的 EtherNet/IP 交換器或 CIP Security 參數。
   * *高風險原因*：會破壞工業通訊所需的「確定性（Determinism）通訊」與安全硬體聯鎖，可能引發設備不可逆的硬體損壞。

---

## 9. Boundaries (公開資料回答極限)

這套公開知識導讀資料集目前具有嚴格的邊界，**不能回答、不能推論且不能直接決定**以下實際問題：

* **具體配置參數 (Detailed Config CLI / API)**：無法回答具體防火牆 ACL 命令、VLAN 劃分、VPN 協定埠口與多重驗證 (MFA) 軟體選型 [2]。
* **軟體開發與 SDK 代碼 (Code Implementation)**：無法提供任何 OPC UA C++/C#/Python SDK 的代碼、NodeSet XML 定義、Namespace 建構腳本 [3, 4, 5]。
* **變數與暫存器定址 (Registers & Tag Mapping)**：無法提供任何特定控制器（如 Rockwell ControlLogix）的實體 Tag 分配、Modbus 暫存器映射地址與 IEC 61131-3 變數定義 [6]。
* **詳細網路設計與佈線 (Physical Topology Details)**：無法回答實體光纖與雙絞線之佈線規範、交換器頻寬與訊號衰減指標，亦無法決定工業網路備援協定（如 DLR, RSTP）的具體配置參數 [1, 6]。
* **合規性與認證 (Compliance Checklists)**：無法提供實質的合規審計與現場防爆等級（ATEX / Class I Div 2）硬體認證清單 [1, 6]。

---

## 10. Knowledge Gaps (知識缺口與優先級)

為使架構師具備真正的落地規劃與企業 IT/OT 架構設計能力，以下為目前資料集的核心知識缺口，並標註下一階段 NUWA 應補充引入口之優先級：

### High Priority (最優先補充領域)
1. **ISA-95 製造企業系統整合標準 (Level 3-4 Interface)**：
   * *缺失內容*：缺乏製造執行系統 (MES) 與企業資源規劃 (ERP) 之間數據對接、工單拋轉、BOM 結構、物料追蹤的功能模型與數據標準。
2. **ISA-99 / IEC 62443 工業自動化與控制系統安全標準 (OT Security Practice)**：
   * *缺失內容*：缺乏將通用安全治理概念轉化為具體的安全區域與通道 (Zones & Conduits)、安全等級 (Security Level 1-4) 的實施原則。
3. **Purdue Model (普渡分層隔離模型) 工業網路實務部署指南**：
   * *缺失內容*：缺乏 Level 0 至 Level 5 的工業安全網路詳細劃分、工業 DMZ (IDMZ) 區路由設計、防火牆 ACL 設計與單向安全閘道 (Data Diode) 實施細則。

### Medium Priority (次優先補充領域)
4. **主流現場通訊協定轉換 (Modbus / PROFINET / MQTT Sparkplug B)**：
   * *缺失內容*：完全缺乏非 OPC UA 協議（如 Modbus RTU/TCP、PROFINET、PROFIBUS、MQTT）的暫存器映射、數據獲取頻率，以及多協議轉換閘道器（Gateway）選型。
5. **多供應商控制系統生態 ( Siemens / Mitsubishi / Beckhoff)**：
   * *缺失內容*：除了 Rockwell 以外，完全缺乏 Siemens TIA Portal, Mitsubishi MELSEC 等工控現場最常見品牌的控制器結構、 Fault Codes 映射與安全控制器整合。

### Low Priority (後續补充領域)
6. **工業時序數據庫 (Historian) 壓縮與雲端 Data Lake 大規模對接**：
   * *缺失內容*：缺乏時序數據庫（如 OSIsoft PI System）的 Deadband 數據壓縮演算法、高頻歷史數據持久化備援複製，以及其與 IT 雲端大數據湖的數據流設計。

---

## 11. Source Index (知識領域與來源對照索引)

| Knowledge Domain (知識領域) | 核心學科主題 | 支持的來源文件 | 來源引用標記 | 通用/特定 |
| :--- | :--- | :--- | :--- | :--- |
| **OT Security & Risk Governance** | 性能、可用性與安全原則（PRAS優先權）；高階風險管理與合規；事故回應框架 | IT01.md | `[1]` | 跨平台通用 |
| **ICS Operational Defenses** | 縱深防禦實務；遠端存取原則與限制；修補程式與計畫維護窗口管理；事件回應與鑑識 | IT02.md | `[2]` | 跨平台通用 |
| **OPC UA Core Semantics** | 跨平台系統互操作性；資訊模型（Information Model）；Client/Server 與 PubSub 通訊架構 | IT03.md | `[3]` | 跨平台通用 |
| **Industrial Data Access Quality** | 工業數據元數據；DataType, StatusCode, Timestamp；採樣與訂閱數據品質機制 | IT04.md | `[4]` | 跨平台通用 |
| **Industrial Alarm Context** | 異常與警報 Condition 模型；跨系統傳遞保留 Context；Acknowledge 與 Suppression 狀態機 | IT05.md | `[5]` | 跨平台通用 |
| **Platform Boundary Control** | ControlLogix/GuardLogix 控制器；EtherNet/IP 工業連線；CIP Security 與 Fault Codes | IT06.md | `[6]` | Rockwell 特定平台 |

---

### NUWA Handoff Gateway Confirmation
本手冊已將 IT/OT 整合架構師的「現有可宣稱能力（邊界）」、「已知系統衝突權衡 (Trade-offs)」、「高風險的反模式 (Anti-patterns)」與「致命的知識缺口 (Knowledge Gaps)」進行了原子化的梳理。

下一階段 **NUWA** 在蒸餾 **Expert Thinking** 時，應以此手冊之 **Section 10 Knowledge Gaps** 作為優先外部引入口，抓取 **ISA-95, IEC 62443 與 Purdue Model** 原始標準全文注入 **IT / OT Role Brain**，以補足架構師落地實務設計之拼圖。
