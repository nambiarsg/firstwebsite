# Campaign Performance Monitor

A modern React-based dashboard for monitoring marketing campaign performance across multiple channels (Email, Push, SMS, WhatsApp).

## Features

### 🎯 Multi-Channel Support
- **Email Campaigns**: Track impressions, clicks, CTR, and conversions
- **Push Notifications**: Monitor sent, delivered, open rates, and revenue metrics
- **SMS Campaigns**: Analyze delivery rates, click-through rates, and ROI
- **WhatsApp Campaigns**: Track message delivery, read rates, and conversions

### 📊 Key Metrics Dashboard
- **Primary KPIs**: Impressions, Clicks, CTR, Conversions with trend indicators
- **Secondary Metrics**: CPM, CPC, Spend, CPA with percentage changes
- **Real-time Performance**: Color-coded trend indicators (green for positive, red for negative)

### 📈 Advanced Analytics
- **Interactive Charts**: Line charts showing performance trends over time
- **Campaign Segmentation**: 
  - Automatic vs Promotional campaigns
  - Platform breakdown (iOS/Android)
  - Territory-based analysis
- **Performance Insights**: Automated identification of best-performing campaigns, platforms, and territories

### 📁 Data Upload & Processing
- **PDF Upload**: Upload campaign data via PDF files for each channel
- **Automatic Extraction**: Simulated data extraction from uploaded PDFs
- **Expected Data Points**:
  - Engaged conversion rate
  - Receivers conversion rate  
  - Revenue (last 30 days)
  - AOV and purchase metrics
  - Platform and territory breakdowns

### 🎨 Modern UI/UX
- **Purple Gradient Theme**: Matching the provided screenshot design
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, smooth transitions, and animations
- **Collapsible Sidebar**: Space-efficient navigation with filter options

## Technology Stack

- **Frontend**: React 18 with Hooks
- **Charts**: Recharts for interactive data visualization
- **Icons**: Lucide React for consistent iconography
- **Build Tool**: Vite for fast development and building
- **Styling**: Custom CSS with modern design patterns

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd campaign-performance-monitor
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Switching Between Channels
- Use the channel tabs at the top to switch between Email, Push, SMS, and WhatsApp
- Each channel has its own set of metrics and performance data

### Uploading Campaign Data
1. Click on the upload area in any channel tab
2. Select a PDF file containing your campaign data
3. The system will simulate data extraction and update the dashboard
4. View the extracted metrics in the KPI cards and charts

### Analyzing Performance
- **Metric Cards**: View key performance indicators with trend changes
- **Performance Charts**: Toggle different metrics on/off to customize the view
- **Chart Types**: Switch between automatic campaigns, promotional campaigns, platform analysis, and territory breakdown
- **Top Channels Widget**: See which traffic sources are performing best

### Filtering Data
Use the sidebar filters to narrow down your analysis:
- Date range selection
- Channel-specific filtering
- Campaign-level filtering
- Ad group and keyword filtering

## Data Structure

The application expects the following data structure from uploaded PDFs:

```javascript
{
  metrics: {
    engagedConversionRate: number,
    receiversConversionRate: number,
    revenue: number,
    aov: number,
    purchases: number,
    buyers: number
  },
  campaigns: {
    automatic: {
      ios: Array<{month, sent, delivered, clicked}>,
      android: Array<{month, sent, delivered, clicked}>
    },
    promotional: {
      ios: Array<{month, sent, delivered, clicked}>,
      android: Array<{month, sent, delivered, clicked}>
    },
    territories: {
      northAmerica: Array<{month, sent, delivered, clicked}>,
      europe: Array<{month, sent, delivered, clicked}>,
      asia: Array<{month, sent, delivered, clicked}>
    }
  }
}
```

## Customization

### Adding New Channels
1. Add the new channel to the `channels` array in `Dashboard.jsx`
2. Update the `getDefaultMetrics` function in `MetricsCards.jsx`
3. Add appropriate icons and colors

### Modifying Metrics
- Edit the metrics configuration in `MetricsCards.jsx`
- Update the chart data structure in `PerformanceChart.jsx`
- Customize the styling in `styles.css`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository.