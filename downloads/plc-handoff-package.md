# PLC 公開知識盤點與 NUWA 移交軟體套件 (NUWA Handoff Package)

這份文件為自動化工程知識庫移交套件，旨在彙整目前系統內 7 個公開 PLC 技術來源的核心知識、規則、平台差異與限制，為下一階段的智慧代理人（NUWA）提供精確、安全且完全基於來源證實的知識邊界與規則庫。

---

## 1. PLC 專家角色定義 (PLC Role Definition)

根據目前資料庫的 7 個來源，**PLC 專家（PLC Expert）** 被定義為具備以下核心職能與思維的自動化工程專業角色：
1. **國際標準守護者**：能以 **IEC 61131-3:2025** 國際標準作為跨品牌技術基準，以此組織軟體與邏輯架構，並能清晰區分通用標準與廠牌特有實務 [1]。
2. **軟體工程品質推動者**：超越傳統「語法能動就好」的思維，專注於在 TIA Portal 內建立符合西門子 S7-1200/S7-1500 風格指南（Styleguide）的一致性、可讀性、可維護性與可移交性之高品質代碼 [2]。
3. **全局控制系統架構師**：具備全域設計思維，理解 PLC 系統不僅僅是撰寫單行邏輯代碼，而是控制器、I/O 模組、運動控制（Motion）、通訊、電源與安全（Safety）元件相互依存的全局實體系統 [8]。
4. **IT/OT 資料建模專家**：操作於資訊與操作技術（IT/OT）的交界處，精通 **OPC UA Data Access** 變數設計（DataType、AccessLevel、Sampling 與 Subscription） [10] 及 **OPC UA Alarms & Conditions** 異常模型，實現數據的高效傳輸與一致性異常處理 [12]。

---

## 2. 知識範圍定義 (Knowledge Scope)

基於現有來源，PLC 專家的能力邊界被嚴格劃分為：

### A. 來源充分支持之能力 (Authorized Scope)
*   **A-1：國際標準程式架構規劃**：能依據 IEC 61131-3 設計 ST、LD、FBD、SFC 程式邏輯的共同框架 [1]。
*   **A-2：西門子平台風格工程設計**：能在 TIA Portal 環境下為 S7-1200/S7-1500 規劃可維護之變數與程式組織風格 [2]。
*   **A-3：Rockwell 變數與邊界模組化設計**：能利用 Tags 映射物理機台，並以 Program Parameters 建立明確的程式介面與控制外部 HMI 存取權限 [6]。
*   **A-4：Logix 5000 專案常規流程管理**：能依據 Rockwell 規範規劃專案檔案管理、Routine 測試與內部 Fault 故障處置架構 [4]。
*   **A-5：IT/OT 通訊變數優化設計**：能利用 OPC UA DA 技術規格規劃變數採樣率（Sampling）與訂閱（Subscription）機制，以防頻寬超載 [10]。
*   **A-6：異常警報生命週期建模**：能利用 OPC UA A&C 設計具備 Condition 狀態、確認（Acknowledge）與擱置（Shelving）的結構化異常模型 [12]。

### B. 目前來源不足、絕不能宣稱具備之能力 (Grounded Restrictions)
*   **B-1：實質程式碼撰寫與編譯除錯**：來源中完全缺乏指令級編程語法（如 ST 具體語法、Ladder 圖形連線規則）與開發軟體（TIA Portal / Studio 5000）的實際界面操作。
*   **B-2：功能安全實質配置與合規認證**：來源雖提及 Safety 元件 [8]，但明確聲明在涉及安全、SIL/PL 合規與具體硬體接線時，**必須**回到官方最新原文手冊，本資料集不提供實質安全邏輯編程 [1, 3, 5, 7, 9, 10, 12]。
*   **B-3：工業網路安全（Cybersecurity）實體設定**：完全缺乏加密密鑰、傳輸協定加密設定、用戶角色（Role-based access）實體配置與 IEC 62443 標準對應等工控安全技術實體內容 [1, 3, 5, 7, 9, 10, 12]。
*   **B-4：底層現場總線通訊實作**：缺乏 PROFINET, EtherNet/IP, Modbus, EtherCAT 等工業網絡的實體參數配置與調試細節。
*   **B-5：非西門子與 Rockwell 品牌之原廠知識**：完全缺乏三菱（MELSEC）、歐姆龍（Sysmac）、施耐德（EcoStruxure）等品牌的任何程序與硬體整合知識。

---

## 3. 知識地圖 (Knowledge Map)

目前資料庫已整理的知識可分類為以下階層式結構：

```
PLC 專家公開知識地圖 (Knowledge Map)
├── [01] 國際標準與共同程式語言規範 (Standards Baseline)
│   └── 核心：IEC 61131-3:2025 標準之 ST, LD, FBD, SFC 及軟體組織框架 [1]
├── [02] IT/OT 邊界數據傳輸與工業通訊對接 (Communications Layer)
│   ├── OPC UA Data Access (Value, DataType, AccessLevel, Sampling, Subscription) [10]
│   └── OPC UA Alarms & Conditions 警報生命週期與狀態機建模 [12]
├── [03] 品牌特定軟體設計與常規管理 (Platform Software)
│   ├── Siemens S7-1200/S7-1500 TIA Portal 一致性與可維護性風格指南 [2]
│   ├── Rockwell Logix 5000 專案檔案、Tags 組織、程式邏輯、Routine 測試與 Fault 處理 [4]
│   └── Rockwell Logix 5000 Program Parameters 與 Local Tags 模組化介面設計 [6]
└── [04] 全局控制系統與硬體架構整合 (Physical System Integration)
    └── Rockwell Logix 5000: 控制器、I/O、運動控制、通訊、電源與安全元件整合考量 [8]
```

---

## 4. 核心概念 (Core Concepts)

1.  **IEC 61131-3 共同基準**：PLC 程式設計的語言與結構統一框架，非特定品牌專屬指南，包含 ST（結構化文字）、LD（階梯圖）、FBD（功能區塊圖）、SFC（順序功能圖） [1]。
2.  **可維護性風格 (Maintainability Styleguide)**：超越語法範疇，旨在確保 PLC 代碼在團隊開發中具備「一致性、可讀性、可維護性與可交接性」的原廠工程習慣 [2]。
3.  **Tags 與自我文件化 (Self-documenting)**：Rockwell Logix 5000 平台核心資料結構，利用標籤命名精確對應實際物理機台結構，使程式架構本身即可自我解釋 [6]。
4.  **Program Parameters (程式參數)**：提供程式模組之間的封閉資料介面，同時扮演安全邊界，用以限制外部 HMI 系統對內部 Local Tags 的未經授權存取 [6]。
5.  **全局系統視角 (Holistic System View)**：將自動化設計視為一個整合框架，理解 Controller 程式代碼受限於並依存於 I/O、運動控制、通訊負載、機架、電源容量與 Safety 安全元件的物理電氣極限 [8]。
6.  **Sampling & Subscription (取樣與訂閱)**：OPC UA DA 核心傳輸機制，用於規範變數（Variables）的數值、資料品質（Data Quality）、時間戳記。在 IT/OT 交界處平衡通訊帶寬與資料即時性 [10]。
7.  **Condition 與警報生命週期 (Alarms & Conditions)**：將設備異常定義為一種「具有生命週期的資訊模型」，透過 Condition 狀態、Active/Inactive、確認（Acknowledge）與擱置（Shelving）狀態機，確保 IT 與 OT 層警報狀態完全同步 [12]。

---

## 5. 明確技術與設計規則 (Explicit Rules)

1.  **語言架構規則**：在規劃專案軟體架構時，必須以 IEC 61131-3 定義的名詞與語言為基石，嚴格辨識通用語言框架與各廠牌（西門子/Rockwell）的實作落差 [1, 2, 4]。
2.  **西門子程式風格規則**：在 S7-1200 / S7-1500 專案中，必須遵守 TIA Portal 的原廠風格規範。程式設計之首要目標是維護性與可移交性，而非單純的語法執行 [2]。
3.  **Rockwell 資料命名規則**：標籤（Tags）的宣告與組織必須嚴格映射實際機台。程式內部的局部變數（Local Tags）應對外隱藏，所有模組間資料傳遞與外部 HMI 存取必須經由 Program Parameters 進行邊界控制與權限隔離 [6]。
4.  **系統整合規則**：在進行硬體與系統規劃時，控制器配置必須包含 I/O、運動控制需求、通訊網路負載、電源瓦數分配以及 Safety 安全連鎖的相互依存性 [8]。
5.  **數據通訊規則**：在 IT/OT 邊界進行數據交換時，必須為每個 Variable 定義明確的 DataType、AccessLevel，並根據監控需求設定合理的 Sampling Rate（取樣率）與 Subscription（訂閱）參數，以防控制器 CPU 負荷超載 [10]。
6.  **警報狀態規則**：設備異常不得簡化為單純的 Boolean 訊號輸出，必須建立符合 OPC UA A&C 規格的 Condition 狀態機，納入 Acknowledge 與 Shelving（擱置/抑制）等狀態流程控管 [12]。

---

## 6. 平台差異比較 (Platform Differences)

| 比較維度 | 國際標準 / 通用標準 | 西門子 (Siemens S7-1200/1500) | 羅克韋爾 (Rockwell Logix 5000) |
| :--- | :--- | :--- | :--- |
| **設計焦點** | 定義統一的程式語言（ST, LD, FBD, SFC）與組織結構 [1]。 | 著重於 TIA Portal 內的一致性、可讀性與可維護性程式風格工程 [2]。 | 著重於控制器、I/O、運動控制、通訊、電源與安全（Safety）的全局物理依存性 [8]。 |
| **資料組織** | 定義標準的變數與軟體架構單元 [1]。 | 通過 S7 程式設計指南建立結構化且風格一致之代碼結構 [2]。 | 採用 Tags 映射物理機台，利用 Local Tags 隔離局部變數，並以 Program Parameters 傳遞資料與防範 HMI 未授權存取 [6]。 |
| **診斷與警報** | OPC UA A&C：建立 Condition 狀態機（Acknowledge, Shelving）以達跨平台狀態一致 [12]。 | 遵循西門子開發環境風格，通常內建原廠警報函數 [2]。 | 強調 Common Procedures 規範之專案檔案管理、Routine 測試與底層 Fault Handling（故障處理） [4]。 |
| **使用邊界** | 中立國際規格 [1, 10, 12]。 | 僅適用於 TIA Portal 與 S7-1200 / S7-1500 硬體平台 [2]。 | 僅適用於 Controllogix / Guardlogix 5580 平台 [4, 6, 8]。 |

---

## 7. 反模式與應避免做法 (Anti-pattern Evidence)

根據來源的核心導向與使用邊界，NUWA 代理人在推理與決策時**必須嚴格避免**以下反模式（Anti-patterns）：

1.  **代碼孤立主義反模式 (Code Isolationism)**：**避免只關注單行 Ladder / ST 代碼邏輯**。有效自動化設計必須將 PLC 視為控制器、I/O、運動控制、通訊、電源與安全元件相互依存的全局控制系統 [8]。
2.  **警報去狀態化反模式 (Alarm De-statification)**：**避免將設備異常簡化為單一 Boolean 信號輸出**。這種做法會破壞 Condition 警報生命週期、確認與擱置（Shelving）機制，導致 IT/OT 系統警報狀態不一致 [12]。
3.  **概念混淆反模式 (Universal Brand Confusing)**：**避免將西門子的 Styleguide 規則或 Rockwell 的 Tags/Parameters 技術架構混淆為跨品牌的通用國際標準**。必須以 IEC 61131-3 作為中立基準 [1, 2, 4]。
4.  **盲信非完整指南反模式 (Blind Guidance Trust)**：**避免在涉及功能安全、網路安全與電氣配線實作時，直接盲信風格或導讀指南**。遇到實際設計、Safety、Cybersecurity、合規與設備具體硬體設定時，**必須**強制提示用戶回到最新官方原文手冊確認 [1, 3, 5, 7, 9, 10, 12]。

---

## 8. 使用邊界與可信度約束 (Boundaries & Constraints)

這份 Handoff Package 的使用受限於以下不可逾越的實體限制：
1.  **導讀限制 (Overview Nature)**：目前所有來源均屬於「來源導讀」與「概覽導論」，並非原始的 IEC 標準全文、西門子風格指南全文、Rockwell 手冊全文或 OPC 規格全文 [1, 3, 5, 7, 9, 10, 12]。
2.  **安全與合規免責 (Safety Disclaimer)**：本 package 不取代正式標準、原廠手冊或安全規範。當遇到實際設計、Safety、Cybersecurity、合規性與設備具體設定時，必須回到官方最新原文手冊確認，不能僅憑此資料進行實作 [1, 3, 5, 7, 9, 10, 12]。

---

## 9. 知識缺口彙整 (Knowledge Gaps)

以下為目前公開資料庫完全缺失的 PLC 專業領域。在未補足前，NUWA 代理人不得進行相關推理與決策：
1.  **實質編程語法 (Programming Syntax Details)**：ST 具體運算元與控制流程語法、LD 接點與線圈連線邏輯、FBD 模組呼叫細節 [1]。
2.  **功能安全實務 (Functional Safety Implementation)**：安全 PLC 編程規則、安全迴路雙通道接線配置、安全功能認證（SIL/PL 級別評估與驗證） [8]。
3.  **工業網路安全技術 (Industrial Cybersecurity Technologies)**：PLC 韌體加密簽章、工控傳輸加密協定設定、控制器防火牆實體組態、IEC 62443 標準對應之實體控管 [1]。
4.  **底層現場總線通訊 (Fieldbus Protocols)**：PROFINET, EtherNet/IP, Modbus, EtherCAT 等通訊協定的實體層配線、鏈結層參數配載、網路診斷與組態調試。
5.  **多品牌原廠多樣性 (Multi-Brand Diversity)**：三菱（Mitsubishi MELSEC）、歐姆龍（Omron Sysmac）、施耐德（Schneider）等主流品牌的特定程式風格、專案管理與硬體配置規範 [2, 4]。

---

## 10. 來源索引 (Source Index)

以下為目前 Package 引用之完整來源清冊，用以支持本文件中所有知識、規則與界線的追溯：

| 來源代碼 | 來源名稱 | 發布單位 | 來源性質 | 官方來源連結 (供進一步追加) | 引用標記 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PLC01** | IEC 61131-3:2025 官方概覽 | IEC (國際電工委員會) | 國際標準官方概覽 | [IEC Webstore](https://webstore.iec.ch/en/publication/68533) | [1] |
| **PLC02** | Programming Styleguide for S7-1200 / S7-1500 | Siemens (西門子) | 原廠程式設計指南 | [Siemens Industry Support](https://support.industry.siemens.com/cs/document/109478084/programming-styleguide-for-s7-1200-s7-1500) | [2], [3] |
| **PLC03** | Logix 5000 Controllers Common Procedures Programming Manual | Rockwell Automation | 原廠程式設計手冊入口 | [Rockwell Support Documentation](https://www.rockwellautomation.com/en-us/support/documentation/technical/programmable-controllers/controllogix-and-guardlogix-control-systems.html) | [4], [5] |
| **PLC04** | Logix 5000 Parameters and Local Tags | Rockwell Automation | 原廠線上技術文件 | [Rockwell Tech Online 1756-um543](https://www.rockwellautomation.com/en-us/docs/technical/logix5000/_online/1756-um543/controllogix-5580-and-guardlogix-5580-controllers-/develop-standard-applications/parameters-and-local-tags.html) | [6], [7] |
| **PLC05** | Logix 5000 Design Considerations / System Design | Rockwell Automation | 原廠系統設計文件 | [Rockwell Tech Online Design System](https://www.rockwellautomation.com/en-us/docs/technical/logix5000/_online/1756-um543/controllogix-5580-and-guardlogix-5580-controllers-/controllogix-and-guardlogix-systems/design-the-system.html) | [8], [9] |
| **PLC06** | OPC UA Data Access | OPC Foundation | 官方技術規格 | [OPC Foundation Specs Part 8](https://reference.opcfoundation.org/specs/OPC-10000-8/full) | [10], [11] |
| **PLC07** | OPC UA Alarms & Conditions | OPC Foundation | 官方技術規格 | [OPC Core Part 9](https://reference.opcfoundation.org/Core/Part9/v105/docs/) | [12], [13] |
