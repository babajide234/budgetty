import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Category, Transaction } from "@/types/budget";
import {
  Edit2Icon,
  MoreHorizontalIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";

interface CategoriesListProps {
  categories: Category[];
  transactions: Transaction[];
  onAddCategory: () => void;
  onEditCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
}

export default function CategoriesList({
  categories = [],
  transactions = [],
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
}: CategoriesListProps) {
  const incomeCategories = categories.filter((cat) => cat.type === "income");
  const expenseCategories = categories.filter((cat) => cat.type === "expense");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Calculate spending for each category
  const getCategorySpending = (categoryId: string) => {
    return transactions
      .filter((t) => t.category_id === categoryId)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  };

  const renderCategoryList = (categoryList: Category[]) => {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categoryList.map((category) => {
          const spending = getCategorySpending(category.id);
          const budgetLimit = category.budget_limit || 0;
          const percentage =
            budgetLimit > 0 ? (spending / budgetLimit) * 100 : 0;

          return (
            <Card key={category.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div>
                  <CardTitle className="text-md font-medium">
                    <div className="flex items-center">
                      <div
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: category.color }}
                      />
                      {category.name}
                    </div>
                  </CardTitle>
                  <CardDescription>
                    {category.type === "expense"
                      ? "Expense Category"
                      : "Income Source"}
                  </CardDescription>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontalIcon className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onEditCategory(category)}>
                      <Edit2Icon className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => onDeleteCategory(category.id)}
                    >
                      <Trash2Icon className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent>
                {category.type === "expense" && category.budget_limit ? (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Spent: {formatCurrency(spending)}</span>
                      <span>
                        Budget: {formatCurrency(category.budget_limit)}
                      </span>
                    </div>
                    <Progress
                      value={Math.min(percentage, 100)}
                      className="h-2"
                      indicatorClassName={
                        percentage > 100 ? "bg-red-500" : undefined
                      }
                    />
                    <p className="text-xs text-right text-muted-foreground">
                      {percentage > 100
                        ? `${Math.round(percentage)}% (Over budget)`
                        : `${Math.round(percentage)}%`}
                    </p>
                  </div>
                ) : (
                  <div className="py-2">
                    <p className="text-sm">
                      {category.type === "income"
                        ? `Total received: ${formatCurrency(spending)}`
                        : `Total spent: ${formatCurrency(spending)}`}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}

        {/* Add category card */}
        <Card
          className="border-dashed cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={onAddCategory}
        >
          <CardContent className="flex flex-col items-center justify-center h-full py-6">
            <div className="rounded-full bg-primary/10 p-3 mb-2">
              <PlusIcon className="h-6 w-6 text-primary" />
            </div>
            <p className="text-sm font-medium">Add New Category</p>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Tabs defaultValue="expense" className="space-y-4">
      <div className="flex justify-between items-center">
        <TabsList>
          <TabsTrigger value="expense">Expenses</TabsTrigger>
          <TabsTrigger value="income">Income</TabsTrigger>
        </TabsList>
        <Button onClick={onAddCategory} size="sm">
          <PlusIcon className="h-4 w-4 mr-2" />
          Add Category
        </Button>
      </div>
      <TabsContent value="expense" className="space-y-4">
        {expenseCategories.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">
              No expense categories yet
            </p>
            <Button onClick={onAddCategory}>
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Your First Category
            </Button>
          </div>
        ) : (
          renderCategoryList(expenseCategories)
        )}
      </TabsContent>
      <TabsContent value="income" className="space-y-4">
        {incomeCategories.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">
              No income categories yet
            </p>
            <Button onClick={onAddCategory}>
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Your First Category
            </Button>
          </div>
        ) : (
          renderCategoryList(incomeCategories)
        )}
      </TabsContent>
    </Tabs>
  );
}
