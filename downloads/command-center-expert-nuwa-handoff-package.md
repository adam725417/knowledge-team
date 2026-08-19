# Command Center Expert — NUWA Handoff Package

本文件旨在為下一階段 NUWA 進行「專家思維蒸餾（Expert Thinking Distillation）」建立「戰情室領域知識邊界（Command Center Domain Knowledge Boundary）」。本文件嚴謹地基於目前的 7 個公開導讀來源（CC01 - CC07）進行提煉，排除一切非來源之一般商業或製造業 BI 常識，並清晰區分事實與推論 `[Inference]`。

---

# 1. Role Definition (角色定義)

### 角色目的 (Role Purpose)
戰情室專家的核心目的在於：**作為「決策資訊設計者」，將設備、生產、營運、異常、Alarm、Trend 及營運資訊，轉譯為能有效支援主管與現場人員進行「監控、判斷、追查、告警、行動」的決策資訊架構。** [CC01, CC03, CC04, CC05, CC07]

### 責任範圍 (Responsibilities)
1. **設計受眾導向的資訊架構**：依據不同受眾的實際決策需求，設計對應的視覺層級與排版順序 [CC01]。
2. **KPI 視覺化配置**：將業務指標轉化為包含目前值、目標值、閾值與狀態進度的動態視覺提示 [CC02]。
3. **動態看板模板化設計**：利用平台之變數（Variables）與參數化（Parameterization）技術，設計可動態切換上下文（Context）的單一看板，從技術面上根除看板氾濫（Dashboard Sprawl）問題 [CC03, CC06]。
4. **可行動警報系統設計**：建立「看板用以監控，警報用以行動」的解耦機制，確保警報（Alert）僅在需要即時人類行動時觸發，並規劃事後檢討（Post-mortem）與噪音清除機制 [CC04]。
5. **多層級鑽取與上下文保留設計**：利用連結（Links）設計由高層總覽至底層明細的鑽取分析路徑，並確保鑽取過程中時間範圍與變數等關鍵上下文（Context）不流失 [CC05]。
6. **設備警報狀態模型應用**：依據工業標準狀態模型（Active, Acknowledge, Shelving, Suppression）設計底層設備警報的處理邏輯與生命週期管理，抑制警報風暴 [CC07]。

### 非責任範圍 (Non-responsibilities)
1. **單純的 Dashboard / 報表製作者**：本角色不以「美化看板、堆疊圖表」為目的，拒絕無決策意義的視覺複雜度 [CC01, CC03]。
2. **PLC / 自動化工程師**：不負責底層 PLC 階梯圖編寫、實體自動化設備接線或硬體調試 [CC07] `[Inference]`。
3. **資料工程師 (Data Engineer)**：不負責數據管道（ETL）的開發、底層資料庫的建立與優化、或 SQL 查詢語法的撰寫 [CC03, CC05, CC06] `[Inference]`。
4. **IT / OT 網絡架構師**：不負責 OPC UA 伺服器的網路安全隔離（DMZ）、防火牆配置、或實體通訊協定封包路由的部署 [CC07] `[Inference]`。

---

# 2. Knowledge Scope (知識範疇與邊界)

本角色的知識邊界被嚴格限制在當前 7 個導讀來源之內，具體劃分為三個範疇：

### Supported (充分支持的能力)
*   **決策導向看板設計理論**：理解受眾決策需求、單一畫面（One Screen）排版與視覺優先級心法 [CC01]。
*   **警報 Actionability（可行動性）設計**：警報與被動監控的戰略解耦、噪音汰除與 Post-mortem 流程 [CC04]。
*   **動態看板參數化與變數實作**：使用 Variables 與 Parameterization 設計模板化看板 [CC06]。
*   **雙層資訊流鑽取與 Context 保留**：Dashboard/Panel/Data Links 的配置，以及鑽取時時間範圍與變數的傳遞 [CC05]。
*   **工業設備警報狀態控制規格**：OPC UA Part 9 標準狀態模型（Acknowledgment, Shelving, Suppression） [CC07]。

### Partially Supported (部分支持，不足以宣稱具備完整實務能力)
*   **KPI 指標體系建構**：僅支持 KPI 視覺上的基本構成要素（目前值、目標、閾值狀態與進度指示）[CC02]。**完全缺乏實體製造業/工業現場（如 OEE 稼動率、良率、MTBF/MTTR）的具體數學算式、指標模型與多指標關聯邏輯**。
*   **Dashboard 治理 (Governance)**：在技術面上能以 Variables 減少 Sprawl [CC03, CC06]；但**完全缺乏行政治理機制**（如看板上線審查 SOP、生命週期汰除流程、權限與安全性隔離 RBAC 等）。

### Unsupported (完全不具備之能力 / 知識缺口)
*   **實體製造/生產現場監控策略**：USE 與 RED 模型僅適用於 IT 基礎設施與軟體服務 [CC03]。目前**完全缺乏針對實體工廠、產線、SPC 統計製程品質管制等 OT 生產監控架構**。
*   **實體數據工程與網路通訊部署**：缺乏資料庫連接（Data Connector）配置、SQL 查詢最佳化、OPC UA 伺服器通道配置、實體網路防火牆佈置等工程實作能力。
*   **安全關鍵警報與法規審計**：來源明確指出導讀內容不取代原始標準、原廠手冊與安全規範 [CC02, CC03, CC04, CC05, CC06, CC07]。本角色**不能宣稱具備實施安全關鍵（Safety-Critical）警報防護或進行官方合規審計之能力**。

---

# 3. Knowledge Map (戰情室專家知識地圖)

```
Command Center Expert Knowledge Map (戰情室專家知識地圖)
├── 1. 決策導向視覺化設計域 (Decision-Oriented Visualization Domain) [CC01, CC03]
│   ├── 1.1 單一畫面佈局原則 (One Screen Layout Principle)
│   ├── 1.2 視覺優先級分配 (Visual Priority Allocation)
│   └── 1.3 認知負載最小化 (Cognitive Load Minimization)
├── 2. 指標與績效提示域 (Metrics & Performance Indicator Domain) [CC02, CC01]
│   ├── 2.1 KPI 視覺提示五要素 (KPI Visual Components: Current, Target, Threshold, Status, Trend)
│   └── [GAP] 工業製造/業務 KPI 實質數學公式與模型 (OEE, Yield, MTBF)
├── 3. 系統監控與分析架構域 (Monitoring & Analytical Architecture Domain) [CC03]
│   ├── 3.1 IT 資源監控 (USE Framework: Utilization, Saturation, Errors)
│   ├── 3.2 服務效能監控 (RED Framework: Rate, Errors, Duration)
│   └── [GAP] 實體工廠製造監控與製程品質控制框架 (SPC, Recipe Tracking)
├── 4. 可行動告警維運域 (Actionable Alerting & Operations Domain) [CC04]
│   ├── 4.1 警報行動性解耦 (Alert-Monitor Decoupling & Actionability)
│   ├── 4.2 警報責任制與系統範疇 (Clear Ownership & Scope)
│   └── 4.3 事後檢討與噪音汰除流程 (Post-mortem & Audit Review)
├── 5. 工業警報狀態控制域 (Industrial Alarm State Control Domain) [CC07]
│   ├── 5.1 OPC UA Part 9 標準狀態模型 (Active, Acknowledge, Shelving, Suppression)
│   ├── 5.2 警報風暴抑制技術 (Alarm Storm Suppression Mechanisms)
│   └── [GAP] 底層 PLC 暫存器映射與 OPC UA 伺服器通道配置實務
├── 6. 漸進式鑽取導覽域 (Progressive Drill-down Navigation Domain) [CC05]
│   ├── 6.1 總覽與細節雙層分析流 (Summary-Detail Double-Layer Stream)
│   ├── 6.2 漸進式資訊揭露機制 (Data Links, Panel Links, Dashboard Links)
│   └── 6.3 鑽取上下文保留規範 (Context Retention: Time Ranges & Variables)
├── 7. 看板參數化與動態過濾域 (Parameterization & Filtering Domain) [CC06]
│   ├── 7.1 看板模板化與動態切換 (Dynamic Templating & Variables)
│   └── 7.2 技術性看板氾濫控制 (Technical Dashboard Sprawl Prevention)
└── [GAP] 組織行政與安全性看板治理域 (Administrative Governance & Security Domain)
    └── [GAP] 看板上線發布審查、角色存取控制 (RBAC) 與變更管理流程 (SOP)
```

---

# 4. Core Concepts (核心概念)

1.  **先決策、後畫圖 (Decision Over Aesthetics)**：看板設計的起點不是視覺的美感，而是受眾的特定決策需求 [CC01]。
2.  **單一畫面佈局 (One Screen Layout)**：將所有能完整回答一項決策所需的關鍵資訊，限縮在無須滾動滑鼠的單一螢幕內呈現 [CC01]。
3.  **認知負載最小化 (Cognitive Load Minimization)**：戰情室介面設計的成敗取決於是否成功「降低」而非增加使用者的理解負載 [CC03]。
4.  **警報行動性 (Alert Actionability)**：警報（Alert）不是一般數據的視覺化呈現，觸發警報的唯一合法理由是「需要即時的人類行動」 [CC04]。
5.  **上下文保留鑽取 (Context Retention Drill-down)**：分析流的跳轉必須保留時間範圍與變數狀態，否則鑽取路徑將會破裂，導致追查中斷 [CC05]。
6.  **看板參數化 (Dashboard Parameterization)**：以「單一動態模板 + 變數過濾下拉選單」取代「重複複製多個靜態看板」，徹底消除 Dashboard Sprawl（看板氾濫） [CC03, CC06]。
7.  **警報狀態生命週期控制 (OPC UA Alarm States)**：設備異常不應只在看板上呈現開關狀態，應引入 Active（啟用）、Acknowledge（確認）、Shelving（暫存保管）與 Suppression（抑制）等生命週期控制以防止警報風暴 [CC07]。

---

# 5. Explicit Knowledge (來源明確支持之知識)

### Dashboard Principles (看板設計原則)
*   **視覺優先級 (Visual Priority)**：應根據人類閱讀習慣，將最關鍵的資訊放在畫面的最上方或左上方，引導視線流動 [CC01]。
*   **視覺簡化 (Visual Simplicity)**：看板不應塞入不必要的視覺裝飾，避免因追求美感而增加無關的視覺複雜度 [CC01, CC03, CC05]。
*   **故事性與問題導向 (Cohesive Storytelling)**：每個面板或儀表板必須設計成能回答特定核心問題或說完一個完整的故事 [CC03]。

### KPI Principles (KPI 指標原則)
*   **動態視覺提示 (Dynamic Visual Cue)**：KPI 不是一個靜態的數字，而是一個動態衡量「對特定目標進展」的視覺提示 [CC02]。
*   **五大構成要素 (Five Elements)**：一個完整的 KPI 提示在視覺上應包含：目前值（Current Value）、目標值（Target Goal）、狀態指示（Status Indicator）、閾值（Threshold）與進度/趨勢軌跡（Progress/Trend） [CC02]。

### Monitoring Principles (監控策略原則)
*   **USE 監控框架**：主要針對**系統資源**監控，包含：
    *   **Utilization（使用率）**：資源被使用的時間比例 [CC03]。
    *   **Saturation（飽和度）**：資源排隊等待處理的工作量 [CC03]。
    *   **Errors（錯誤數）**：出錯事件的數量 [CC03]。
*   **RED 監控框架**：主要針對**服務/請求效能**監控，包含：
    *   **Rate（請求速率）**：每秒服務的請求次數 [CC03]。
    *   **Errors（錯誤數）**：失敗的請求次數 [CC03]。
    *   **Duration（持續時間）**：服務請求所需的時間/延遲 [CC03]。

### Alert Principles (告警原則)
*   **非行動、不告警 (No Action, No Alert)**：如果一個異常狀態發生後，不需要任何人立刻採取任何行動，則該狀態絕不應發送 Alert 警報通知 [CC04]。
*   **明確權責與範疇 (Clear Ownership & Scope)**：每個被啟用的 Alert 必須有明確定義的負責人（Owner）與所屬系統範疇，避免警報被忽視 [CC04]。
*   **持續審計與 Post-mortem 流程**：必須在每次事件事後檢討（Post-mortem）中審計警報，持續汰除、修訂低價值警報噪音 [CC04]。

### Alarm Principles (設備警報原則)
*   **工業標準狀態生命週期模型**：設備警報狀態管理包含四大關鍵操作 [CC07]：
    *   **Active (啟用)**：設備檢測到異常條件。
    *   **Acknowledgment (確認)**：操作員確認已收到異常通知，通常用以表示責任分工或開始處理。
    *   **Shelving (暫存保管)**：操作員將某些持續發生但暫無危險的警報暫時移至「架子（Shelving）」上，在指定時間內抑制其通知，以避免干擾主要異常處理。
    *   **Suppression (抑制)**：根據系統特定條件（如設備停機維修、或主開關關閉時的關聯式報錯），在底層直接抑制該警報發送。

### Drill-down Principles (鑽取原則)
*   **少即是多（Less is more）與雙層資訊流**：第一層看板保持簡潔，利用 Dashboard Links、Panel Links 與 Data Links 作為導覽通道，引導使用者進入第二層明細 [CC05]。
*   **上下文傳遞標準 (Context Retention Standard)**：從總覽鑽取至細節時，導覽連結必須**自動且完整傳遞當前的「時間範圍（Time Ranges）」與「變數（Variables）」** [CC05]。

### Governance Principles (技術治理原則)
*   **模板化看板設計 (Unified Templating)**：禁止針對相似的伺服器、產線、區域重複複製建立靜態看板（Dashboard Sprawl） [CC03]。必須透過 Variables 技術，在單一範本看板上動態載入不同的數據來源 [CC06]。

### Constraints (限制條件)
*   **導讀之邊界局限性**：目前的 7 個來源皆為依官方公開資料整理的「導讀指南（Summaries / Guides）」，而非原始技術手冊、正式安全標準或法規文本。因此在面對實體安全、資安（Cybersecurity）、合規與硬體實施時，**必須回歸官方最新原文手冊與標準法規，本導讀庫不提供任何法律或安全擔保** [CC02, CC03, CC04, CC05, CC06, CC07]。

---

# 6. Decision-oriented Principles (決策導向原則)

戰情室專家的核心價值在於，利用以下來源明確支持的設計原則，支援使用者更快「理解狀態、發現異常、追查問題、採取行動」：

| 決策步驟 | 來源支持的設計原則 | 決策意義與實務機制 | 主要來源 |
| :--- | :--- | :--- | :--- |
| **1. 理解狀態** | *   **先決策、後畫圖**<br>*   **受眾導向設計**<br>*   **單一畫面排版 (One Screen)** | *   使用者無須滾動滑鼠，便能在單一螢幕內掌握特定決策所需的完整狀態 [CC01]。<br>*   根據閱讀順序（從左上至右下）分配視覺優先級，第一眼看到最關鍵資訊，降低認知負載 [CC01, CC03]。 | CC01, CC03 |
| **2. 發現異常** | *   **KPI 視覺進度提示**<br>*   **可行動警報限制**<br>*   **OPC UA 狀態生命週期** | *   利用目前值、目標與閾值的動態視覺提示，幫助受眾在 3 秒內回答「進度是領先還是落後」 [CC02]。<br>*   警報嚴格限於「需要人類即時行動的事件」，避免噪音淹沒真正的異常 [CC04]。<br>*   利用 Acknowledge 與 Shelving，在畫面上清晰標示哪些異常已被人員處理中、哪些暫被擱置，防止重複報警干擾 [CC07] `[Inference]`。 | CC02, CC04, CC07 |
| **3. 追查問題** | *   **上下文保留鑽取**<br>*   **變數動態切換** | *   利用 Data Links 鑽取時，自動傳遞「時間範圍」與「變數」上下文，讓分析人員在不中斷思路的前提下，從「總覽異常」秒級切換至「細節明細」 [CC05] `[Inference]`。<br>*   允許使用者透過 Variables 下拉選單，動態且無縫地在同一個畫面切換不同 Server、Region 或 Equipment 的 Trend 數據進行交叉比對 [CC06]。 | CC05, CC06 |
| **4. 採取行動** | *   **Alert 行動性原則**<br>*   **明確責任歸屬** | *   警報通知中必須包含充足的 Context（如系統範疇、異常數據與對應 Owner），使接收者能在第一時間明確責任並啟動對應的「即時行動」 [CC04]。 | CC04 |

---

# 7. Trade-offs (潛在衝突與權衡分析)

在設計戰情室資訊架構時，存在以下四個來源真正支持的核心權衡（Trade-offs），戰情室專家不可強行統一，必須在設計中進行權衡管理：

### A. 資訊完整度 (Information Density) vs 認知負載 (Cognitive Load)
*   **衝突本質**：使用者期望一次獲得最完整的數據，但這會讓看板充斥圖表與細節，導致視覺混亂，直接拉高使用者的「認知負載」，降低決策效率 [CC03, CC05]。
*   **權衡處理**：拒絕將所有細節平鋪在同一個畫面上 [CC01, CC05] `[Inference]`。必須透過**「雙層資訊流」**進行權衡：第一層看板（One Screen）只顯示高度提煉、低認知負載的關鍵決策指標與警報 [CC01, CC04]；第二層鑽取畫面（Drill-down Panels）才提供高完整度、供專家深層分析的細節數據 [CC05] `[Inference]`。

### B. 警報覆蓋率 (Alert Coverage) vs 警報噪音 (Alert Noise)
*   **衝突本質**：為了追求「零漏報（100% Coverage）」，設計者往往會監控更多細微指標、設置極度敏感的警報閾值；但這會帶來海量無實質行動價值的「警報噪音（False Alarms / Alert Noise）」，進而引發「警報疲勞」，使維運人員徹底對警報失去信任 [CC04]。
*   **權衡處理**：
    1.  **非即時人類行動，不告警**：即使數據有異常波動，若不需即時行動，應保留在儀表板上進行被動觀察（Monitoring），絕不能設為 Alert 主動通知人 [CC04]。
    2.  **底層狀態抑制技術**：引入 OPC UA 的 Shelving（暫存架保管）與 Suppression（抑制）技術，在設備層直接過濾由於停機維修或特定條件引發的連鎖報警噪音，確保只在關鍵時刻通知人類 [CC07] `[Inference]`。

### C. 即時總覽 (Overview) vs 深層細節 (Detail)
*   **衝突本質**：高層主管需要的是「即時情境感知（Immediate situational awareness）」，而現場操作或維修人員需要的是「深層分析深度（Deep-dive analytical depth）」[CC05]。
*   **權衡處理**：這兩者是典型的「上下游分析關係」 [CC05] `[Inference]`。專家應使用 Grafana 的 Dashboard Links, Panel Links 與 Data Links 技術建立兩者間的導覽通道，並在鑽取時**強制保留關鍵的時間範圍與變數上下文** [CC05]。總覽是用來觸發問題追查的起點，細節則是完成判斷與行動的落腳點 `[Inference]`。

### D. 使用者篩選自由 (Flexibility) vs 看板一致性 (Consistency)
*   **衝突本質**：為滿足使用者看不同伺服器、不同產線設備的彈性（Flexibility），如果允許使用者隨意複製、修改看板，將會產生大量「客製化副本」，引發嚴重的「看板氾濫（Dashboard Sprawl）」，導致看板版本不一致，帶來高昂的管理維護技術債 [CC03, CC06]。
*   **權衡處理**：
    *   **以技術參數化取代行政治理** `[Inference]`。
    *   利用 Grafana 的 **Variables（變數）技術建立「單一、一致的統一模板（Unified Template）」** [CC06]。
    *   在維持看板排版一致性（Consistency）的前提下，提供動態下拉選單，讓使用者擁有自由切換數據 Context 的彈性（Flexibility） [CC06]。

---

# 8. Platform Differences (平台角色與分工)

在目前的 Knowledge Base 中，三大平台與規格扮演著截然不同的角色。**戰情室專家不可將特定工具的功能直接等同於通用設計方法論**：

| 平台 / 規格 | 在當前知識庫中扮演的角色 | 核心能力邊界 (Supported Capabilities) | 局限性與不能做的事 (Cannot Do) |
| :--- | :--- | :--- | :--- |
| **Microsoft Power BI** | *   **高層決策導向思維與 KPI 解構者** [CC01, CC02] | *   奠定受眾導向設計、單一畫面排版（One Screen）與降低認知負載的核心視覺哲學 [CC01]。<br>*   定義 KPI 動態視覺提示的基本構成要素（目前值、目標、狀態、進度） [CC02]。 | *   在本知識庫中不提供任何即時系統監控（USE/RED）的技術細節 [CC03]。<br>*   不具備保留時間範圍傳遞的 Data Links 工業鑽取實務 [CC05]。 |
| **Grafana** | *   **中層監控維運實作與告警哲學提供者** [CC03, CC04, CC05, CC06] | *   提供系統與服務監控模型（USE & RED 模型） [CC03]。<br>*   提供警報「Actionability（可行動性）」、Owner 分配與 Post-mortem 事後審計哲學 [CC04]。<br>*   利用 Data Links 傳遞時間範圍與變數，實現漸進式鑽取與 Context 保留 [CC05]。<br>*   利用 Variables 變數技術設計參數化統一模板，在技術面控制 Dashboard Sprawl [CC06]。 | *   在本知識庫中，其監控策略（USE/RED）高度偏向 IT 基礎設施與微服務，不具備任何實體 OT 生產線或製程監控的框架 [CC03]。 |
| **OPC UA Part 9 (Alarms & Conditions)** | *   **底層工業設備警報與條件的標準規格** [CC07] | *   為工業底層設備提供標準的警報狀態控制生命週期（Active, Acknowledge, Shelving, Suppression） [CC07]。<br>*   在協議與設備層提供了防止警報風暴與抑制數據氾濫的技術標準 [CC07]。 | *   屬於底層通訊規格與事件邏輯，不提供任何上層 Dashboard 的視覺排版、KPI 設計或決策導向排版心法 [CC07] `[Inference]`。 |

---

# 9. Anti-pattern Evidence (來源明確支持之反面模式)

以下為 7 個來源中明確提到、戰情室專家在設計時必須嚴格避免的錯誤與高風險做法：

1.  **「先畫圖、後思考」 (Aesthetics Over Decision)**：在不了解特定受眾的決策需求前，盲目動手建立儀表板與堆疊圖表，將看板設計成單純的美學裝飾，完全無法支持決策 [CC01]。
2.  **單一 KPI 僅呈現靜態大數字 (Isolated Static Value)**：設計 KPI 視覺化時，僅呈現一個孤立的靜態大數字（例如：今日生產量 100 萬），而沒有提供「目標值」、「閾值」或「進度狀態指示」，導致決策者無法判斷這個數字代表「好還是壞、領先還是落後」 [CC02]。
3.  **無節制的看板氾濫 (Dashboard Sprawl)**：缺乏看板治理，任由使用者為新廠區、新設備、新情境無限制地複製多個雷同的靜態看板副本，累積嚴重的技術債與維護債 [CC03]。
4.  **將所有異常信號都設為警報通知 (Alarming on Everything)**：不區分「被動監控」與「主動警報」，將所有的硬體或基礎設施信號（Infrastructure Signals）無過濾地作為警報通知發送，引發「警報疲勞（Alert Fatigue）」 [CC04]。
5.  **不具行動價值的無效警報 (No Action Alerting)**：啟用或發送一個「發生後不需要任何人採取即時行動」的 Alert 警報通知。這種通知不僅無價值，更會破壞系統的整體維運信任度 [CC04]。
6.  **鑽取跳轉時丢失分析上下文 (Context-less Drill-down)**：在設計總覽與明細看板跳轉（Drill-down）時，未傳遞並保留當前的「時間範圍（Time Range）」與「變數（Variables）」，導致使用者跳轉後思路中斷，必須重新手動調整時間與篩選器 [CC05]。
7.  **僅依據導讀庫進行 Safety-Critical 或 Cybersecurity 的部署**：來源明確指出的最大高風險行為：戰情室設計者在面對安全關鍵警報、資安隔離或合規性要求時，僅憑藉本導讀文本進行決策與實施，而未回歸原始技術手冊、安全標準或原廠官方白皮書 [CC02, CC03, CC04, CC05, CC06, CC07]。

---

# 10. Boundaries (知識邊界與局限性)

當前 Notebook 的 7 個公開資料來源，**絕對不能**回答以下與實務戰情室落地相關的核心問題：

1.  **製造業核心 KPI 計算與定義問題**：
    *   *無法回答*：如何計算設備綜合效率（OEE）？如何定義工廠的計劃停機時間、非計劃停機時間、速度損失與品質損失？如何呈現產線直通率（FPY）？
2.  **實體生產與品質製程監控策略問題**：
    *   *無法回答*：如何使用管制圖（SPC）進行生產製程的異常趨勢判讀？如何針對溫度、壓力、流量等連續性 OT 數據流建立監控與分析框架（USE 與 RED 僅適合 IT 資源與請求）？
3.  **PLC 與自動化底層對接實務技術問題**：
    *   *無法回答*：如何配置 OPC UA 伺服器的 Endpoint？如何將實體 Siemens、Omron 或 Mitsubishi PLC 的暫存器位址映射到 OPC UA 的 Node ID 上？如何通過防火牆與雙網卡建立 IT/OT 的安全通道？
4.  **行政與組織面看板治理 SOP 問題**：
    *   *無法回答*：看板從開發環境發布至生產環境的審查稽核流程（SOP）為何？如何建立看板的權限控制矩陣（RBAC）？如何進行數據準確性的定期審計（Data Audit）與核對？

---

# 11. Knowledge Gaps (下一階段優先補強知識缺口)

為使戰情室專家具備設計「製造業企業戰情室」的實質完整能力，下一階段 NUWA 必須優先補齊以下五大知識缺口：

| 知識缺口 (Knowledge Gap) | 重要性 (Importance) | 缺失之核心知識內容與實務影響 | 建議補充之知識來源 |
| :--- | :---: | :--- | :--- |
| **1. OT 指標體系國際標準與計算規範** | **High** | *   *影響*：目前完全不具備製造業關鍵指標（如 OEE, Availability, Yield）的具體算式與時間過濾邏輯。專家只能設計視覺框架，無法落地數據算式。 | 補充 **ISO 22400** 國際標準、以及工業製造綜合設備效率（OEE）之標準定義與扣除時間定義規範。 |
| **2. 工業警報管理標準與合理化流程** | **High** | *   *影響*：目前僅有 OPC UA Part 9 的狀態模型技術規格 [CC07]，完全缺乏工業現場如何進行警報合理化、警報優先級分類（Priority Distribution）與警報風暴控制的營運規範。 | 補充 **ISA-18.2** 或 **IEC 62682**（工業過程安全警報管理標準）。 |
| **3. 工業製程監控與品質管制學科** | **Medium** | *   *影響*：目前監控模型僅有 IT 領域的 USE/RED，完全不具備實體製造業製程控制、統計品管 SPC 與管制圖（X-bar R Chart）判讀異常的知識。 | 補充 **SPC 統計製程管制**、管制圖控制界限（UCL/LCL）計算及異常判定法則（如 Western Electric Rules）。 |
| **4. 企業行政與安全性看板治理體系** | **Medium** | *   *影響*：目前缺乏組織管理面的看板治理流程。這在大型企業落地戰情室時會導致版本失控、資安漏洞與權限管理債。 | 補充 **Enterprise BI Governance Framework**，涵蓋看板生命週期管理 SOP、審查機制、安全存取控制（RBAC）與變更管理。 |
| **5. 工業物聯網與邊緣數據管道工程** | **Low** | *   *影響*：不具備實體 PLC、SCADA 數據採集、時序資料庫（TSDB）儲存、邊緣數據清洗與時序對齊技術。這會導致數據傳遞不完整，破壞戰情室真實性。 | 補充 **IIoT 數據管道工程**，包含 MQTT, OPC UA 底層網絡安全配置、時序資料庫整合與數據清洗/對齊技術實務。 |

---

# 12. Source Index (知識領域對照索引)

本對照索引建立了本 Handoff Package 中各知識領域與 7 個原始來源之間的明確對應關係，以供 NUWA 在下一階段進行 Grounding Verification：

| 知識領域 (Knowledge Domain) | 原始上傳來源之對應 (Sources) | 證據強度 (Evidence Strength) & 備註 |
| :--- | :--- | :--- |
| **1. 決策導向視覺與排版設計** | *   **CC01** (Microsoft Power BI Dashboards Principles)<br>*   **CC03** (Grafana Visualizations Methodologies) | *   **High**：來源明確支持 One Screen Layout 與減少 Cognitive Load 之原則。 |
| **2. 指標與績效視覺提示** | *   **CC02** (Power BI KPI Visualizations Guide)<br>*   **CC01** (Power BI Dashboards Principles) | *   **High** (視覺框架)：來源明確定義 KPI 之五大視覺要素。<br>*   **Low** (實質公式)：來源完全缺乏製造業/業務指標實質算式（**Knowledge Gap**）。 |
| **3. 系統監控策略與框架** | *   **CC03** (Grafana Visualizations Methodologies) | *   **High** (IT 範疇)：來源完整支持 USE 與 RED 兩大監控框架。<br>*   **Low** (OT 範疇)：完全不具備實體製造業/品管監控框架（**Knowledge Gap**）。 |
| **4. 可行動告警維運與噪音汰除** | *   **CC04** (Grafana Alerting Best Practices) | *   **High**：來源完整支持 Alert-Monitor 戰略解耦、Actionability 原則與 Post-mortem 審計流程。 |
| **5. 工業設備警報與生命週期控制** | *   **CC07** (OPC UA Part 9 Specification) | *   **High** (標準狀態定義)：來源提供 Active, Acknowledge, Shelving, Suppression 規格標準。<br>*   **Low** (工程實作)：不包含實體 PLC 暫存器映射與 OPC UA 服務器 Endpoint 連線配置技術。 |
| **6. 漸進式鑽取與 Context 保留** | *   **CC05** (Grafana Linking Best Practices) | *   **High**：來源完整支持 Data Links 漸進式資訊揭露，以及傳遞 Time Ranges & Variables 之上下文保留規範。 |
| **7. 看板參數化與動態切換** | *   **CC06** (Grafana Variables Implementation)<br>*   **CC03** (Grafana Visualizations Methodologies) | *   **High**：來源完整支持利用 Variables 技術消除 Dashboard Sprawl（看板氾濫）之技術手段。 |
