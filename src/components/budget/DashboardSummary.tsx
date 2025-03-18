import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowDownIcon, ArrowUpIcon, PlusIcon } from "lucide-react";
import { Button } from "../ui/button";
import { FinancialSummary } from "@/types/budget";

interface DashboardSummaryProps {
  summary: FinancialSummary;
  onAddTransaction: () => void;
}

export default function DashboardSummary({
  summary,
  onAddTransaction = () => {},
}: DashboardSummaryProps) {
  const { totalIncome, totalExpenses, balance, savingsProgress } = summary;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <ArrowUpIcon className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatCurrency(totalIncome)}
          </div>
          <p className="text-xs text-muted-foreground">This month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <ArrowDownIcon className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatCurrency(totalExpenses)}
          </div>
          <p className="text-xs text-muted-foreground">This month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
          <div
            className={`h-4 w-4 ${balance >= 0 ? "text-green-500" : "text-red-500"}`}
          >
            {balance >= 0 ? "+" : "-"}
          </div>
        </CardHeader>
        <CardContent>
          <div
            className={`text-2xl font-bold ${balance >= 0 ? "text-green-600" : "text-red-600"}`}
          >
            {formatCurrency(Math.abs(balance))}
          </div>
          <p className="text-xs text-muted-foreground">
            {balance >= 0 ? "Surplus" : "Deficit"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Savings Progress
          </CardTitle>
          <Button size="sm" variant="outline" onClick={onAddTransaction}>
            <PlusIcon className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">{savingsProgress}%</div>
          </div>
          <Progress value={savingsProgress} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-2">
            Towards your goals
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
