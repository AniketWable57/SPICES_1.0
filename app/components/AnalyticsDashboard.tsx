import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { BOTTOM_NAV_HEIGHT } from '../constants';
import { AnalyticsDashboardProps } from '../types/components';
import {
    getAverageOrderValue,
    getChartData,
    getDailyProfit,
    getMonthlyProfit,
    getTotalWeightProcessed,
    getUniqueCustomers,
    getYearlyProfit
} from '../utils';

const { width } = Dimensions.get('window');

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ orders }) => {
  // Calculate metrics
  const dailyProfit = getDailyProfit(orders);
  const monthlyProfit = getMonthlyProfit(orders);
  const yearlyProfit = getYearlyProfit(orders);
  const totalWeight = getTotalWeightProcessed(orders);
  const uniqueCustomers = getUniqueCustomers(orders);
  const avgOrderValue = getAverageOrderValue(orders);
  const chartData = getChartData(orders);
  const monthlyOrders = orders.filter(order => {
    const orderDate = new Date(order.date);
    const now = new Date();
    return orderDate.getMonth() === now.getMonth() && 
           orderDate.getFullYear() === now.getFullYear();
  }).length;

  // Calculate growth percentage
  const getGrowthPercentage = () => {
    if (orders.length < 2) return 0;
    
    const lastWeekOrders = orders.filter(order => {
      const orderDate = new Date(order.date);
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return orderDate >= oneWeekAgo;
    }).length;
    
    const previousWeekOrders = orders.filter(order => {
      const orderDate = new Date(order.date);
      const twoWeeksAgo = new Date();
      twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return orderDate >= twoWeeksAgo && orderDate < oneWeekAgo;
    }).length;
    
    if (previousWeekOrders === 0) return lastWeekOrders > 0 ? 100 : 0;
    
    return ((lastWeekOrders - previousWeekOrders) / previousWeekOrders) * 100;
  };

  // Get top customers
  const getTopCustomers = () => {
    const customerMap: Record<string, { name: string; totalSpent: number; orders: number }> = {};
    
    orders.forEach(order => {
      if (!customerMap[order.customerName]) {
        customerMap[order.customerName] = {
          name: order.customerName,
          totalSpent: 0,
          orders: 0
        };
      }
      customerMap[order.customerName].totalSpent += order.total;
      customerMap[order.customerName].orders += 1;
    });
    
    return Object.values(customerMap)
      .sort((a, b) => b.totalSpent - a.totalSpent)
      .slice(0, 3);
  };

  // Get monthly revenue trend
  const getMonthlyTrendData = () => {
    const monthlyData = Array(12).fill(0);
    
    orders.forEach(order => {
      const orderDate = new Date(order.date);
      const month = orderDate.getMonth();
      const currentYear = new Date().getFullYear();
      
      if (orderDate.getFullYear() === currentYear) {
        monthlyData[month] += order.total;
      }
    });
    
    return monthlyData;
  };

  // Get peak hours
  const getPeakHours = () => {
    const hourCounts = Array(24).fill(0);
    
    orders.forEach(order => {
      const orderDate = new Date(order.date);
      const hour = orderDate.getHours();
      hourCounts[hour] += order.total;
    });
    
    const maxHour = hourCounts.indexOf(Math.max(...hourCounts));
    return maxHour;
  };

  const topCustomers = getTopCustomers();
  const monthlyTrend = getMonthlyTrendData();
  const growthPercentage = getGrowthPercentage();
  const peakHour = getPeakHours();
  const growthColor = growthPercentage >= 0 ? '#4CAF50' : '#F44336';
  const growthIcon = growthPercentage >= 0 ? 'trending-up' : 'trending-down';

  return (
    <ScrollView 
      style={styles.analyticsContainer}
      contentContainerStyle={styles.analyticsContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={['#8B4513', '#A0522D']}
        style={styles.header}
      >
        <Ionicons name="analytics" size={50} color="#FFD700" />
        <Text style={styles.headerTitle}>Business Analytics</Text>
        <Text style={styles.headerSubtitle}>Data-driven insights for growth</Text>
      </LinearGradient>

      {/* Performance Metrics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Performance Overview</Text>
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <LinearGradient colors={['#2196F3', '#1976D2']} style={styles.metricGradient}>
              <MaterialIcons name="today" size={24} color="#FFF" />
              <Text style={styles.metricValue}>₹{dailyProfit.toLocaleString()}</Text>
              <Text style={styles.metricLabel}>Today's Revenue</Text>
            </LinearGradient>
          </View>
          
          <View style={styles.metricCard}>
            <LinearGradient colors={['#4CAF50', '#388E3C']} style={styles.metricGradient}>
              <MaterialIcons name="calendar-month" size={24} color="#FFF" />
              <Text style={styles.metricValue}>₹{monthlyProfit.toLocaleString()}</Text>
              <Text style={styles.metricLabel}>Monthly Revenue</Text>
            </LinearGradient>
          </View>

          <View style={styles.metricCard}>
            <LinearGradient colors={['#FF9800', '#F57C00']} style={styles.metricGradient}>
              <MaterialIcons name="show-chart" size={24} color="#FFF" />
              <Text style={styles.metricValue}>{monthlyOrders}</Text>
              <Text style={styles.metricLabel}>Monthly Orders</Text>
            </LinearGradient>
          </View>

          <View style={styles.metricCard}>
            <LinearGradient colors={['#9C27B0', '#7B1FA2']} style={styles.metricGradient}>
              <MaterialIcons name={growthIcon} size={24} color="#FFF" />
              <Text style={[styles.metricValue, { color: growthColor }]}>
                {growthPercentage.toFixed(1)}%
              </Text>
              <Text style={styles.metricLabel}>Growth Rate</Text>
            </LinearGradient>
          </View>
        </View>
      </View>

      {/* Revenue Chart */}
      {chartData.length > 0 && (
        <View style={styles.chartSection}>
          <Text style={styles.sectionTitle}>📈 Revenue Trend (Last 7 Days)</Text>
          <BarChart
            data={{
              labels: chartData.map(item => item[0]),
              datasets: [{
                data: chartData.map(item => item[1])
              }]
            }}
            width={width - 40}
            height={200}
            yAxisLabel="₹"
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: '#FFF',
              backgroundGradientFrom: '#FFF',
              backgroundGradientTo: '#FFF',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(139, 69, 19, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(93, 64, 55, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              barPercentage: 0.5,
            }}
            style={styles.chart}
            showValuesOnTopOfBars={true}
          />
        </View>
      )}

      {/* Business Insights */}
      <View style={styles.insightsSection}>
        <Text style={styles.sectionTitle}>💡 Business Insights</Text>
        
        <View style={styles.insightCards}>
          <View style={styles.insightCard}>
            <View style={[styles.insightIcon, { backgroundColor: '#E3F2FD' }]}>
              <FontAwesome5 name="weight" size={24} color="#2196F3" />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>Total Processing</Text>
              <Text style={styles.insightValue}>{totalWeight.toFixed(1)} Kg</Text>
              <Text style={styles.insightDesc}>Total spices processed</Text>
            </View>
          </View>

          <View style={styles.insightCard}>
            <View style={[styles.insightIcon, { backgroundColor: '#E8F5E9' }]}>
              <MaterialIcons name="people" size={24} color="#4CAF50" />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>Customer Base</Text>
              <Text style={styles.insightValue}>{uniqueCustomers}</Text>
              <Text style={styles.insightDesc}>Unique customers</Text>
            </View>
          </View>

          <View style={styles.insightCard}>
            <View style={[styles.insightIcon, { backgroundColor: '#FFF3E0' }]}>
              <MaterialIcons name="attach-money" size={24} color="#FF9800" />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>Avg. Order Value</Text>
              <Text style={styles.insightValue}>₹{avgOrderValue.toFixed(0)}</Text>
              <Text style={styles.insightDesc}>Per transaction</Text>
            </View>
          </View>

          <View style={styles.insightCard}>
            <View style={[styles.insightIcon, { backgroundColor: '#F3E5F5' }]}>
              <Ionicons name="time" size={24} color="#9C27B0" />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>Peak Hour</Text>
              <Text style={styles.insightValue}>{peakHour}:00</Text>
              <Text style={styles.insightDesc}>Best time for business</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Top Customers */}
      {topCustomers.length > 0 && (
        <View style={styles.customersSection}>
          <Text style={styles.sectionTitle}>🏆 Top Customers</Text>
          <View style={styles.customersList}>
            {topCustomers.map((customer, index) => (
              <View key={index} style={styles.customerCard}>
                <View style={styles.customerRank}>
                  <Text style={styles.rankText}>#{index + 1}</Text>
                </View>
                <View style={styles.customerInfo}>
                  <Text style={styles.customerName}>{customer.name}</Text>
                  <View style={styles.customerStats}>
                    <Text style={styles.customerStat}>
                      <FontAwesome5 name="rupee-sign" size={12} color="#795548" /> 
                      {' '}{customer.totalSpent.toLocaleString()}
                    </Text>
                    <Text style={styles.customerStat}>
                      <MaterialIcons name="receipt" size={14} color="#795548" /> 
                      {' '}{customer.orders} orders
                    </Text>
                  </View>
                </View>
                <View style={styles.customerValue}>
                  <Text style={styles.valueText}>VIP</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Recommendations */}
      <View style={styles.recommendationsSection}>
        <Text style={styles.sectionTitle}>🎯 Recommendations</Text>
        <View style={styles.recommendationCard}>
          <MaterialIcons name="lightbulb" size={30} color="#FFD700" style={styles.recommendationIcon} />
          <View style={styles.recommendationContent}>
            <Text style={styles.recommendationTitle}>Actionable Insights</Text>
            {orders.length === 0 ? (
              <Text style={styles.recommendationText}>
                Start by creating your first order! Offer special discounts to attract initial customers.
              </Text>
            ) : dailyProfit > 1000 ? (
              <>
                <Text style={styles.recommendationText}>
                  • Excellent performance! Consider expanding to nearby villages
                </Text>
                <Text style={styles.recommendationText}>
                  • Introduce loyalty program for repeat customers
                </Text>
                <Text style={styles.recommendationText}>
                  • Optimize operations during peak hours ({peakHour}:00)
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.recommendationText}>
                  • Focus on customer retention - follow up with recent customers
                </Text>
                <Text style={styles.recommendationText}>
                  • Consider promotional offers for new customers
                </Text>
                <Text style={styles.recommendationText}>
                  • Share customer testimonials to build trust
                </Text>
              </>
            )}
          </View>
        </View>
      </View>

      {/* Yearly Summary */}
      <View style={styles.summarySection}>
        <Text style={styles.sectionTitle}>📅 Yearly Performance</Text>
        <View style={styles.summaryCard}>
          <LinearGradient
            colors={['#8B4513', '#A0522D']}
            style={styles.summaryGradient}
          >
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Revenue</Text>
                <Text style={styles.summaryValue}>₹{yearlyProfit.toLocaleString()}</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Orders</Text>
                <Text style={styles.summaryValue}>{orders.length}</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Avg Monthly</Text>
                <Text style={styles.summaryValue}>₹{(yearlyProfit / 12).toFixed(0)}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  analyticsContainer: {
    flex: 1,
    backgroundColor: '#fdfdfd',
  },
  analyticsContent: {
    paddingBottom: BOTTOM_NAV_HEIGHT + 40,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingTop: 60,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#FFF',
    marginTop: 5,
    fontStyle: 'italic',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5D4037',
    marginBottom: 15,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    width: width / 2 - 30,
    height: 120,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  metricGradient: {
    flex: 1,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 8,
  },
  metricLabel: {
    fontSize: 12,
    color: '#FFF',
    marginTop: 5,
    opacity: 0.9,
    textAlign: 'center',
  },
  chartSection: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    elevation: 3,
  },
  chart: {
    marginTop: 10,
    borderRadius: 16,
  },
  insightsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  insightCards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  insightCard: {
    width: width / 2 - 30,
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  insightIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 12,
    color: '#795548',
    marginBottom: 2,
  },
  insightValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5D4037',
    marginBottom: 2,
  },
  insightDesc: {
    fontSize: 10,
    color: '#A1887F',
  },
  customersSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  customersList: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    elevation: 2,
  },
  customerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6E0',
  },
  customerRank: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#5D4037',
    marginBottom: 4,
  },
  customerStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  customerStat: {
    fontSize: 12,
    color: '#795548',
    marginRight: 15,
  },
  customerValue: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  valueText: {
    fontSize: 10,
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  recommendationsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  recommendationCard: {
    backgroundColor: '#5D4037',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    elevation: 3,
  },
  recommendationIcon: {
    marginRight: 15,
    marginTop: 2,
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 10,
  },
  recommendationText: {
    fontSize: 14,
    color: '#FFF',
    lineHeight: 20,
    marginBottom: 5,
  },
  summarySection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  summaryCard: {
    borderRadius: 15,
    elevation: 5,
    overflow: 'hidden',
  },
  summaryGradient: {
    padding: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#FFD700',
    marginBottom: 5,
    opacity: 0.9,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
});

export default AnalyticsDashboard;