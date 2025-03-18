import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { SavingsGoal } from "@/types/budget";
import { format } from "date-fns";
import {
  Edit2Icon,
  MoreHorizontalIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";

interface SavingsGoalsListProps {
  goals: SavingsGoal[];
  onAddGoal: () => void;
  onEditGoal: (goal: SavingsGoal) => void;
  onDeleteGoal: (goalId: string) => void;
  onContribute: (goal: SavingsGoal) => void;
}

export default function SavingsGoalsList({
  goals = [],
  onAddGoal,
  onEditGoal,
  onDeleteGoal,
  onContribute,
}: SavingsGoalsListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Savings Goals</h2>
        <Button onClick={onAddGoal} size="sm">
          <PlusIcon className="h-4 w-4 mr-2" />
          Add Goal
        </Button>
      </div>

      {goals.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-muted/20">
          <h3 className="text-lg font-medium mb-2">No savings goals yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first savings goal to start tracking your progress
          </p>
          <Button onClick={onAddGoal}>
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Your First Goal
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal) => {
            const percentage = (goal.current_amount / goal.target_amount) * 100;
            return (
              <Card key={goal.id}>
                <CardHeader
                  className="pb-2"
                  style={{
                    borderBottom: `4px solid ${goal.color || "#3b82f6"}`,
                  }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{goal.name}</CardTitle>
                      {goal.target_date && (
                        <CardDescription>
                          Target:{" "}
                          {format(new Date(goal.target_date), "MMM d, yyyy")}
                        </CardDescription>
                      )}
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
                        <DropdownMenuItem onClick={() => onContribute(goal)}>
                          <PlusIcon className="mr-2 h-4 w-4" />
                          Add Contribution
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEditGoal(goal)}>
                          <Edit2Icon className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => onDeleteGoal(goal.id)}
                        >
                          <Trash2Icon className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress: {Math.round(percentage)}%</span>
                      <span>
                        {formatCurrency(goal.current_amount)} of{" "}
                        {formatCurrency(goal.target_amount)}
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => onContribute(goal)}
                  >
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Contribution
                  </Button>
                </CardFooter>
              </Card>
            );
          })}

          {/* Add goal card */}
          <Card
            className="border-dashed cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={onAddGoal}
          >
            <CardContent className="flex flex-col items-center justify-center h-full py-12">
              <div className="rounded-full bg-primary/10 p-3 mb-2">
                <PlusIcon className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium">Add New Savings Goal</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
