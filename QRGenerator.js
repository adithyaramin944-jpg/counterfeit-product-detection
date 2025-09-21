import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { productsAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  QrCode, 
  Package, 
  Calendar, 
  FileText, 
  Download,
  CheckCircle,
  Copy,
  ExternalLink
} from 'lucide-react';
import QRCode from 'qrcode';

const QRGenerator = () => {
  const { manufacturer } = useAuth();
  const [formData, setFormData] = useState({
    productName: '',
    serialNumber: '',
    manufactureDate: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [generatedProduct, setGeneratedProduct] = useState(null);
  const [qrCodeDataURL, setQrCodeDataURL] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess(false);
  };

  const generateQRCode = async (qrData) => {
    try {
      const dataURL = await QRCode.toDataURL(JSON.stringify(qrData), {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      setQrCodeDataURL(dataURL);
    } catch (err) {
      console.error('Error generating QR code:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await productsAPI.register(formData);
      const product = response.data.product;
      
      setGeneratedProduct(product);
      setSuccess(true);
      
      // Generate QR code
      const qrData = {
        serialNumber: product.serialNumber,
        productName: product.productName,
        verificationUrl: `${window.location.origin}/verify?serial=${product.serialNumber}`,
        timestamp: new Date().toISOString()
      };
      
      await generateQRCode(qrData);
      
      // Reset form
      setFormData({
        productName: '',
        serialNumber: '',
        manufactureDate: '',
        description: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register product');
    } finally {
      setLoading(false);
    }
  };

  const downloadQRCode = () => {
    if (qrCodeDataURL) {
      const link = document.createElement('a');
      link.download = `qr-code-${generatedProduct?.serialNumber}.png`;
      link.href = qrCodeDataURL;
      link.click();
    }
  };

  const copyVerificationLink = () => {
    const link = `${window.location.origin}/verify?serial=${generatedProduct?.serialNumber}`;
    navigator.clipboard.writeText(link);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Product Registration</h1>
        <p className="text-gray-600">Register a new product and generate its QR code</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Registration Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Package className="mr-2 h-5 w-5" />
              Product Information
            </CardTitle>
            <CardDescription>
              Enter the details of your product to register it in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Product registered successfully!
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="productName">Product Name</Label>
                <Input
                  id="productName"
                  name="productName"
                  type="text"
                  required
                  value={formData.productName}
                  onChange={handleChange}
                  className="mt-1"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <Label htmlFor="serialNumber">Serial Number</Label>
                <Input
                  id="serialNumber"
                  name="serialNumber"
                  type="text"
                  required
                  value={formData.serialNumber}
                  onChange={handleChange}
                  className="mt-1"
                  placeholder="Enter unique serial number"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This must be unique across all products
                </p>
              </div>

              <div>
                <Label htmlFor="manufactureDate">Manufacture Date</Label>
                <Input
                  id="manufactureDate"
                  name="manufactureDate"
                  type="date"
                  required
                  value={formData.manufactureDate}
                  onChange={handleChange}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  className="mt-1"
                  placeholder="Enter product description"
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Registering Product...' : 'Register Product'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* QR Code Display */}
        <div className="space-y-6">
          {generatedProduct && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <QrCode className="mr-2 h-5 w-5" />
                  Generated QR Code
                </CardTitle>
                <CardDescription>
                  QR code for {generatedProduct.productName}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {qrCodeDataURL && (
                  <div className="text-center">
                    <div className="inline-block p-4 bg-white rounded-lg shadow-lg">
                      <img 
                        src={qrCodeDataURL} 
                        alt="QR Code" 
                        className="w-64 h-64"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Product:</span>
                    <span className="text-sm">{generatedProduct.productName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Serial Number:</span>
                    <span className="text-sm font-mono">{generatedProduct.serialNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Block Hash:</span>
                    <Badge variant="outline" className="text-xs">
                      {generatedProduct.blockHash.substring(0, 8)}...
                    </Badge>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={downloadQRCode} className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    Download QR
                  </Button>
                  <Button variant="outline" onClick={copyVerificationLink}>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Link
                  </Button>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full" 
                  asChild
                >
                  <a 
                    href={`/verify?serial=${generatedProduct.serialNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Test Verification
                  </a>
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600 mr-3 mt-0.5">
                  1
                </div>
                <div>
                  <p className="text-sm font-medium">Fill in product details</p>
                  <p className="text-xs text-gray-500">Enter accurate product information</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600 mr-3 mt-0.5">
                  2
                </div>
                <div>
                  <p className="text-sm font-medium">Register product</p>
                  <p className="text-xs text-gray-500">Product will be added to blockchain</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600 mr-3 mt-0.5">
                  3
                </div>
                <div>
                  <p className="text-sm font-medium">Download QR code</p>
                  <p className="text-xs text-gray-500">Print and attach to your product</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600 mr-3 mt-0.5">
                  4
                </div>
                <div>
                  <p className="text-sm font-medium">Share verification link</p>
                  <p className="text-xs text-gray-500">Customers can verify authenticity</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
