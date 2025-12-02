# MarvelQuant Architecture Diagrams

## System Architecture Overview

```mermaid
graph TB
    subgraph Client[Client Layer]
        Browser[Web Browser]
    end

    subgraph NextJS[Next.js Application]
        subgraph Pages[App Router Pages]
            Dashboard[Dashboard Page]
            Portfolio[Portfolio Page]
            Trading[Trading Page]
            Analytics[Analytics Page]
            Settings[Settings Page]
        end

        subgraph Components[Component Library]
            UI[UI Components]
            Charts[Chart Components]
            Tables[Table Components]
            Widgets[Widget Components]
            Layout[Layout Components]
        end

        subgraph State[State Management]
            Zustand[Zustand Stores]
            MarketStore[Market Store]
            PortfolioStore[Portfolio Store]
            UIStore[UI Store]
        end

        subgraph Styling[Styling Layer]
            Tailwind[Tailwind CSS]
            DesignTokens[Design Tokens]
            GlobalCSS[Global Styles]
        end
    end

    subgraph Data[Data Layer]
        MockData[Mock Data]
        APIReady[API Ready Hooks]
    end

    Browser --> NextJS
    Pages --> Components
    Components --> State
    Components --> Styling
    State --> Data
```

## Component Hierarchy

```mermaid
graph TD
    subgraph App[Application]
        RootLayout[Root Layout]
    end

    subgraph LayoutComponents[Layout Components]
        DashboardLayout[Dashboard Layout]
        Header[Header]
        Sidebar[Sidebar]
    end

    subgraph UIComponents[UI Components]
        Button[Button]
        Card[Card]
        Input[Input]
        Badge[Badge]
        Modal[Modal]
        Dropdown[Dropdown]
        Tabs[Tabs]
        Tooltip[Tooltip]
    end

    subgraph ChartComponents[Chart Components]
        CandlestickChart[Candlestick Chart]
        LineChart[Line Chart]
        AreaChart[Area Chart]
        VolumeChart[Volume Chart]
    end

    subgraph TableComponents[Table Components]
        DataTable[Data Table]
        PortfolioTable[Portfolio Table]
        TradesTable[Trades Table]
        OrdersTable[Orders Table]
    end

    subgraph WidgetComponents[Widget Components]
        PriceWidget[Price Widget]
        PortfolioSummary[Portfolio Summary]
        MarketOverview[Market Overview]
        WatchList[Watch List]
        RecentTrades[Recent Trades]
    end

    RootLayout --> DashboardLayout
    DashboardLayout --> Header
    DashboardLayout --> Sidebar
    DashboardLayout --> WidgetComponents
    DashboardLayout --> ChartComponents
    DashboardLayout --> TableComponents

    WidgetComponents --> UIComponents
    ChartComponents --> UIComponents
    TableComponents --> UIComponents
```

## Design Token Flow

```mermaid
flowchart LR
    subgraph CSS[CSS Variables]
        Colors[Color Tokens]
        Spacing[Spacing Tokens]
        Typography[Typography Tokens]
        Shadows[Shadow Tokens]
        Borders[Border Tokens]
    end

    subgraph TW[Tailwind Config]
        TWColors[Extended Colors]
        TWSpacing[Extended Spacing]
        TWFonts[Extended Fonts]
    end

    subgraph Components[Components]
        UIComp[UI Components]
        ChartComp[Chart Components]
        LayoutComp[Layout Components]
    end

    Colors --> TWColors
    Spacing --> TWSpacing
    Typography --> TWFonts
    Shadows --> TW
    Borders --> TW

    TWColors --> UIComp
    TWSpacing --> UIComp
    TWFonts --> UIComp
    TW --> ChartComp
    TW --> LayoutComp
```

## Data Flow Architecture

```mermaid
flowchart TD
    subgraph DataSources[Data Sources]
        MockMarket[Mock Market Data]
        MockPortfolio[Mock Portfolio Data]
        MockTrades[Mock Trade Data]
    end

    subgraph Stores[Zustand Stores]
        MarketStore[Market Store]
        PortfolioStore[Portfolio Store]
        UIStore[UI Store]
    end

    subgraph Hooks[Custom Hooks]
        useChart[useChart]
        useWebSocket[useWebSocket]
        useLocalStorage[useLocalStorage]
    end

    subgraph Components[Components]
        Charts[Chart Components]
        Tables[Table Components]
        Widgets[Widget Components]
    end

    MockMarket --> MarketStore
    MockPortfolio --> PortfolioStore
    MockTrades --> MarketStore

    MarketStore --> useChart
    MarketStore --> useWebSocket
    PortfolioStore --> Hooks
    UIStore --> Hooks

    useChart --> Charts
    Hooks --> Tables
    Hooks --> Widgets
```

## Page Structure

```mermaid
flowchart TB
    subgraph DashboardPage[Dashboard Page]
        direction TB
        DHeader[Header with Search and User Menu]
        DSidebar[Sidebar Navigation]
        
        subgraph DContent[Main Content]
            PriceRow[Price Ticker Row]
            MainChart[Main Candlestick Chart]
            
            subgraph DWidgets[Widget Grid]
                PortSum[Portfolio Summary]
                RecentT[Recent Trades]
                WatchL[Watch List]
            end
        end
    end

    DHeader --> DContent
    DSidebar --> DContent
    PriceRow --> MainChart
    MainChart --> DWidgets
```

## Implementation Timeline

```mermaid
gantt
    title MarvelQuant Implementation Timeline
    dateFormat  YYYY-MM-DD
    
    section Phase 1
    Project Setup           :p1, 2024-01-01, 1d
    
    section Phase 2
    Design System          :p2, after p1, 2d
    Base UI Components     :p2b, after p1, 2d
    
    section Phase 3
    Layout Components      :p3, after p2, 1d
    
    section Phase 4
    Chart Components       :p4, after p3, 2d
    
    section Phase 5
    Table Components       :p5, after p4, 2d
    
    section Phase 6
    Dashboard Widgets      :p6, after p5, 2d
    
    section Phase 7
    Pages Integration      :p7, after p6, 2d
    
    section Phase 8
    Polish and Testing     :p8, after p7, 2d
```

## Color System

```mermaid
mindmap
    root((Design Tokens))
        Background
            bg-primary: #0a0a0f
            bg-secondary: #12121a
            bg-tertiary: #1a1a25
            bg-elevated: #22222f
            bg-hover: #2a2a3a
        Text
            text-primary: #ffffff
            text-secondary: #a0a0b0
            text-tertiary: #6b6b7b
            text-muted: #4a4a5a
        Semantic
            success: #22c55e
            danger: #ef4444
            warning: #f59e0b
            info: #3b82f6
        Accent
            accent-primary: #6366f1
            accent-secondary: #8b5cf6
        Chart
            bullish: #22c55e
            bearish: #ef4444
            volume: #3b82f6
```

## Component Variants Example - Button

```mermaid
flowchart LR
    subgraph ButtonVariants[Button Component Variants]
        direction TB
        Primary[Primary - accent-primary bg]
        Secondary[Secondary - bg-elevated with border]
        Success[Success - green bg]
        Danger[Danger - red bg]
        Ghost[Ghost - transparent bg]
    end

    subgraph ButtonSizes[Button Sizes]
        direction TB
        SM[Small - h-8 px-3]
        MD[Medium - h-10 px-4]
        LG[Large - h-12 px-6]
    end

    subgraph ButtonStates[Button States]
        direction TB
        Default[Default]
        Hover[Hover]
        Focus[Focus with ring]
        Disabled[Disabled - opacity-50]
        Loading[Loading with spinner]
    end
```

## Folder Structure Visualization

```mermaid
flowchart TD
    subgraph Root[marvelquant-website]
        src[src/]
        public[public/]
        config[Config Files]
    end

    subgraph SrcFolder[src/ Directory]
        app[app/ - Pages]
        components[components/]
        lib[lib/ - Utilities]
        hooks[hooks/]
        store[store/]
        types[types/]
        data[data/ - Mock]
        styles[styles/]
    end

    subgraph ComponentsFolder[components/ Directory]
        ui[ui/ - Base Components]
        charts[charts/]
        tables[tables/]
        layout[layout/]
        widgets[widgets/]
    end

    Root --> SrcFolder
    src --> SrcFolder
    components --> ComponentsFolder
```

---

These diagrams provide visual representations of:

1. **System Architecture** - Overall application structure
2. **Component Hierarchy** - How components relate to each other
3. **Design Token Flow** - How styling tokens flow through the system
4. **Data Flow** - How data moves through the application
5. **Page Structure** - Layout of the main dashboard
6. **Implementation Timeline** - Gantt chart of development phases
7. **Color System** - Visual representation of the color palette
8. **Component Variants** - Example of how variants work
9. **Folder Structure** - Project organization