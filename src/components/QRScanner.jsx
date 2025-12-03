import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import Button from '../button';

const QRScanner = ({ onScanComplete }) => {
  const [scanning, setScanning] = useState(false);
  const [manualCode, setManualCode] = useState('');

  // Mock function to simulate scanning
  const startScanning = () => {
    setScanning(true);
    // In a real app, we would use the device camera to scan
    // For now, we'll just simulate a successful scan after 3 seconds
    setTimeout(() => {
      const mockQRData = {
        courseId: 'CS101',
        sessionId: 'SESSION_' + Math.floor(Math.random() * 1000),
        timestamp: new Date().toISOString()
      };
      setScanning(false);
      onScanComplete(mockQRData);
    }, 3000);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (manualCode.trim()) {
      // In a real app, we would validate the code format
      onScanComplete({
        courseId: 'MANUAL',
        sessionId: manualCode,
        timestamp: new Date().toISOString()
      });
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <h2 className="text-xl font-bold text-center">QR Code Scanner</h2>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          {scanning ? (
            <div className="mb-4">
              <div className="w-64 h-64 mx-auto bg-gray-100 relative">
                {/* Mock camera viewfinder */}
                <div className="absolute inset-0 border-2 border-blue-500 animate-pulse"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-gray-500">Scanning...</p>
                </div>
              </div>
              <Button 
                className="mt-4 bg-red-500 text-white" 
                onClick={() => setScanning(false)}
              >
                Cancel
              </Button>
            </div>
          ) : (
            <>
              <p className="mb-4 text-gray-600">
                Scan the QR code displayed by your instructor to mark your attendance
              </p>
              <Button 
                className="w-full mb-4 bg-blue-500 text-white" 
                onClick={startScanning}
              >
                Start Camera Scan
              </Button>
              <div className="mt-6">
                <p className="text-sm text-gray-500 mb-2">Or enter attendance code manually:</p>
                <form onSubmit={handleManualSubmit} className="flex">
                  <input
                    type="text"
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    className="flex-1 p-2 border rounded-l"
                    placeholder="Enter code"
                  />
                  <Button 
                    type="submit" 
                    className="bg-green-500 text-white rounded-l-none"
                  >
                    Submit
                  </Button>
                </form>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default QRScanner;