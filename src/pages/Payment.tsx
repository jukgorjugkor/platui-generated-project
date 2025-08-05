import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import BottomNavigation from "@/components/BottomNavigation";
import { ArrowLeft, FileText, CheckCircle, AlertCircle, Clock, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface PaymentItem {
  invoice_id: string;
  description: string;
  amount: string;
  due_date: string;
  status: 'paid' | 'unpaid' | 'overdue';
  payment_date: string | null;
}

const Payment = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await fetch('http://localhost/api/payments.php?student_code=AVA-2024-001');
        const data = await response.json();
        setPayments(data);
      } catch (error) {
        console.error("Failed to fetch payments:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const getStatusInfo = (status: 'paid' | 'unpaid' | 'overdue') => {
    switch (status) {
      case 'paid':
        return { icon: <CheckCircle size={16} className="text-success" />, color: 'text-success', bg: 'bg-success/10' };
      case 'unpaid':
        return { icon: <AlertCircle size={16} className="text-warning" />, color: 'text-warning', bg: 'bg-warning/10' };
      case 'overdue':
        return { icon: <Clock size={16} className="text-destructive" />, color: 'text-destructive', bg: 'bg-destructive/10' };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold">Payment</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Summary */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3">Ringkasan Tagihan</h3>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">Tagihan Belum Dibayar</p>
              <p className="text-2xl font-bold">
                {payments.filter(p => p.status !== 'paid').length}
              </p>
            </div>
            <Button>Bayar Semua</Button>
          </div>
        </Card>

        {/* Payment History */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Riwayat Tagihan</h3>
          {payments.map((payment) => {
            const statusInfo = getStatusInfo(payment.status);
            return (
              <Card key={payment.invoice_id} className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{payment.description}</p>
                    <p className="text-sm text-muted-foreground">#{payment.invoice_id}</p>
                  </div>
                  <Badge variant={payment.status === 'paid' ? 'default' : payment.status === 'unpaid' ? 'secondary' : 'destructive'} className="capitalize">{payment.status}</Badge>
                </div>
                <div className="border-t my-3"></div>
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <p className="text-muted-foreground">Jumlah</p>
                    <p className="font-bold text-primary">Rp {Number(payment.amount).toLocaleString('id-ID')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground">Jatuh Tempo</p>
                    <p className="font-medium">{payment.due_date}</p>
                  </div>
                </div>
                {payment.status !== 'paid' && (
                  <Button className="w-full mt-4">Bayar Sekarang</Button>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Payment;
