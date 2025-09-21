import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Search, 
  QrCode, 
  CheckCircle, 
  XCircle, 
  Package, 
  Calendar,
  Building2,
  Shield,
  AlertTriangle,
  Camera,
  Upload
} from 'lucide-react';
// --- CHANGE 1: Import the new, stable QR scanner library ---
import { Html5QrcodeScanner } from 'html5-qrcode';

// --- CHANGE 2: A new, dedicated component for the QR Scanner UI ---
// This makes the logic cleaner and easier to manage.
const QrScanner = ({ onScanSuccess, onScanCancel }) => {
  useEffect(() => {
    // Note: The 'false' parameter in the constructor is for verbose logging.
    const scanner = new Html5QrcodeScanner(
      'qr-reader-container', // The ID of the div element for the scanner
      {
        qrbox: {
          width: 250,
          height: 250,
        },
        fps: 10, // Frames per second for scanning
      },
      false 
    );

    const handleSuccess = (decodedText, decodedResult) => {
      // Once a QR code is successfully scanned, we stop the scanner
      // and call the onScanSuccess function passed from the parent.
      scanner.clear();
      onScanSuccess(decodedText);
    };

    const handleError = (error) => {
      // Errors are frequent (e.g., camera can't find a QR code), so we'll just ignore them.
      // console.warn("QR Scan Error:", error);
    };

    // Start rendering the scanner
    scanner.render(handleSuccess, handleError);

    // Cleanup function: This is crucial to stop the camera when the component is unmounted.
    return () => {
      scanner.clear();
    };
  }, [onScanSuccess]); // The effect depends on the onScanSuccess function

  return (
    <div className="space-y-4">
      {/* This div is where the scanner's video feed will be injected */}
      <div id="qr-reader-container" className="w-full border rounded-lg"></div>
      <Button
        variant="outline"
        onClick={onScanCancel}
        className="w-full"
      >
        Cancel Scanning
      </Button>
    </div>
  );
};


const Verification = () => {
  const [searchParams] = useSearchParams();
  const [verificationMethod, setVerificationMethod] = useState('manual');
  const [serialNumber, setSerialNumber] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showQRScanner, setShowQRScanner] = useState(false);

  useEffect(() => {
    const serialFromUrl = searchParams.get('serial');
    if (serialFromUrl) {
      setSerialNumber(serialFromUrl);
      setVerificationMethod('manual');
      verifyProduct(serialFromUrl);
    }
  }, [searchParams]);

  // --- CHANGE 3: Removed the old `handleScanResult` function ---

  // --- CHANGE 4: Added a new handler for when the QrScanner component succeeds ---
  const handleQrScanSuccess = (decodedText) => {
    setShowQRScanner(false); // Hide the scanner UI
    try {
      // Attempt to parse the text as JSON, as your original code did
      const qrData = JSON.parse(decodedText);
      if (qrData.serialNumber) {
        setSerialNumber(qrData.serialNumber);
        verifyProduct(qrData.serialNumber);
      }
    } catch (err) {
      // If parsing fails, treat the entire decoded text as the serial number
      setSerialNumber(decodedText);
      verifyProduct(decodedText);
    }
  };
  
  const verifyProduct = async (serial = serialNumber) => {
    if (!serial || !serial.trim()) {
      setError('Please enter a serial number');
      return;
    }

    setLoading(true);
    setError('');
    setVerificationResult(null);

    try {
      const response = await productsAPI.verify(serial);
      setVerificationResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. The product may not exist.');
      setVerificationResult({ isGenuine: false, message: err.response?.data?.message || 'Product not found.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyProduct();
  };

  const resetVerification = () => {
    setVerificationResult(null);
    setError('');
    setSerialNumber('');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Product Verification</h1>
        <p className="text-gray-600">Verify the authenticity of your product</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="mr-2 h-5 w-5" />
              Verify Product
            </CardTitle>
            <CardDescription>
              Choose your preferred verification method
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Verification Method</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={verificationMethod === 'manual' ? 'default' : 'outline'}
                  onClick={() => setVerificationMethod('manual')}
                  className="h-12"
                >
                  <Package className="mr-2 h-4 w-4" />
                  Manual Entry
                </Button>
                <Button
                  variant={verificationMethod === 'qr' ? 'default' : 'outline'}
                  onClick={() => setVerificationMethod('qr')}
                  className="h-12"
                >
                  <QrCode className="mr-2 h-4 w-4" />
                  QR Scan
                </Button>
              </div>
            </div>

            {verificationMethod === 'manual' && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="serialNumber">Serial Number</Label>
                  <Input
                    id="serialNumber"
                    type="text"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    placeholder="Enter product serial number"
                    className="mt-1"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Verifying...' : 'Verify Product'}
                </Button>
              </form>
            )}

            {/* --- CHANGE 5: The entire QR Scanner section is replaced with this new logic --- */}
            {verificationMethod === 'qr' && (
              <div className="space-y-4">
                {!showQRScanner ? (
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                      <QrCode className="h-16 w-16 text-gray-400" />
                    </div>
                    <Button 
                      onClick={() => setShowQRScanner(true)}
                      className="w-full"
                    >
                      <Camera className="mr-2 h-4 w-4" />
                      Start QR Scanner
                    </Button>
                  </div>
                ) : (
                  <QrScanner 
                    onScanSuccess={handleQrScanSuccess}
                    onScanCancel={() => setShowQRScanner(false)}
                  />
                )}
              </div>
            )}
            
            {error && !verificationResult && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  {error}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* --- The Verification Result Card remains unchanged --- */}
        <Card>
           <CardHeader>
             <CardTitle className="flex items-center">
               {verificationResult ? (
                 verificationResult.isGenuine ? (
                   <CheckCircle className="mr-2 h-5 w-5 text-green-600" />
                 ) : (
                   <XCircle className="mr-2 h-5 w-5 text-red-600" />
                 )
               ) : (
                 <Shield className="mr-2 h-5 w-5" />
               )}
               Verification Result
             </CardTitle>
             <CardDescription>
               {verificationResult ? 'Product verification completed' : 'Enter serial number to verify'}
             </CardDescription>
           </CardHeader>
           <CardContent>
             {verificationResult ? (
               <div className="space-y-4">
                 <div className={`p-4 rounded-lg ${
                   verificationResult.isGenuine 
                     ? 'bg-green-600 text-white' 
                     : 'bg-red-600 text-white'
                 }`}>
                   <div className="flex items-center justify-center">
                     {verificationResult.isGenuine ? (
                       <CheckCircle className="h-8 w-8 mr-2" />
                     ) : (
                       <XCircle className="h-8 w-8 mr-2" />
                     )}
                     <span className="text-xl font-bold">
                       {verificationResult.isGenuine ? 'Product is Genuine' : 'Counterfeit or Invalid'}
                     </span>
                   </div>
                   <p className="text-center mt-2 opacity-90">
                     {verificationResult.message}
                   </p>
                 </div>

                 {verificationResult.product && (
                   <div className="space-y-3 pt-2">
                     <h4 className="font-semibold text-gray-900 border-b pb-2">Product Details</h4>
                     {/* You can add product details here if they exist */}
                   </div>
                 )}
                 <Button onClick={resetVerification} variant="outline" className="w-full">
                   Verify Another Product
                 </Button>
               </div>
             ) : (
               <div className="text-center py-8">
                 <Shield className="mx-auto h-12 w-12 text-gray-400" />
                 <h3 className="mt-2 text-sm font-medium text-gray-900">No verification yet</h3>
                 <p className="mt-1 text-sm text-gray-500">
                   Enter a serial number or scan a QR code to verify a product.
                 </p>
               </div>
             )}
           </CardContent>
         </Card>
      </div>
    </div>
  );
};

export default Verification;
