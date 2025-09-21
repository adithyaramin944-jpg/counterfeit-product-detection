import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { productsAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Package, 
  QrCode, 
  Search, 
  TrendingUp, 
  Shield, 
  Plus,
  BarChart3,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const { manufacturer } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalVerifications: 0,
    genuineProducts: 0,
    recentProducts: []
  });
  const [blockchainStats, setBlockchainStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [productsResponse, blockchainResponse] = await Promise.all([
        productsAPI.getMyProducts(),
        productsAPI.getBlockchainStats()
      ]);

      const products = productsResponse.data.products;
      const totalVerifications = products.reduce((sum, product) => sum + product.verificationCount, 0);
      const recentProducts = products.slice(0, 5);

      setStats({
        totalProducts: products.length,
        totalVerifications,
        genuineProducts: products.length, // All registered products are considered genuine
        recentProducts
      });

      setBlockchainStats(blockchainResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Total Products', value: stats.totalProducts, color: '#3b82f6' },
    { name: 'Verifications', value: stats.totalVerifications, color: '#10b981' },
  ];

  const verificationData = [
    { name: 'Jan', verifications: 12 },
    { name: 'Feb', verifications: 19 },
    { name: 'Mar', verifications: 15 },
    { name: 'Apr', verifications: 25 },
    { name: 'May', verifications: 22 },
    { name: 'Jun', verifications: 30 },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {manufacturer?.companyName}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link to="/qr-generator">
              <Plus className="mr-2 h-4 w-4" />
              Register Product
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-glow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Products registered in system
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-glow-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Verifications</CardTitle>
            <Search className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.totalVerifications}</div>
            <p className="text-xs text-muted-foreground">
              Customer verifications performed
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-glow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blockchain Blocks</CardTitle>
            <Shield className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {blockchainStats?.totalBlocks || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Immutable records created
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chain Integrity</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Badge variant={blockchainStats?.chainIntegrity?.isValid ? "success" : "destructive"}>
                {blockchainStats?.chainIntegrity?.isValid ? "Valid" : "Invalid"}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Blockchain verification status
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="mr-2 h-5 w-5" />
              Verification Trends
            </CardTitle>
            <CardDescription>
              Monthly verification statistics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={verificationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="verifications" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Products Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="mr-2 h-5 w-5" />
              Products Overview
            </CardTitle>
            <CardDescription>
              Distribution of your products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Products */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Clock className="mr-2 h-5 w-5" />
              Recent Products
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/products">View All</Link>
            </Button>
          </CardTitle>
          <CardDescription>
            Your recently registered products
          </CardDescription>
        </CardHeader>
        <CardContent>
          {stats.recentProducts.length > 0 ? (
            <div className="space-y-4">
              {stats.recentProducts.map((product) => (
                <div key={product._id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Package className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{product.productName}</h4>
                      <p className="text-sm text-gray-500">SN: {product.serialNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="success">
                      {product.verificationCount} verifications
                    </Badge>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/verify?serial=${product.serialNumber}`}>
                        <Search className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Package className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No products yet</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by registering your first product.
              </p>
              <div className="mt-6">
                <Button asChild>
                  <Link to="/qr-generator">
                    <Plus className="mr-2 h-4 w-4" />
                    Register Product
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/qr-generator">
                <QrCode className="h-6 w-6 mb-2" />
                Register New Product
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/products">
                <Package className="h-6 w-6 mb-2" />
                View All Products
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/verify">
                <Search className="h-6 w-6 mb-2" />
                Verify Product
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
