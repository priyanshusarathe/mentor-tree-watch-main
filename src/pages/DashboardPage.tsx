import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { RiskOverviewCards } from "@/components/dashboard/RiskOverviewCards";
import { StudentTable, Student } from "@/components/dashboard/StudentTable";
import { StudentDetailView } from "@/components/student/StudentDetailView";
import { NotificationsPanel } from "@/components/dashboard/NotificationsPanel";
import { LogOut } from "lucide-react";
import { useAIPredictions } from "@/hooks/useAIPredictions";

// Mock student data
const mockStudents: Student[] = [
	{
		id: "1",
		rollNo: "CS001",
		name: "Pallavi Rana",
		attendance: 95,
		avgTestScore: 88,
		attempts: 3,
		riskLevel: "low",
		trend: "up",
		class: "CS-A",
		department: "Computer Science",
		feeStatus: "Paid",
	},
	{
		id: "2",
		rollNo: "CS002",
		name: "Shiv Chaurasiya",
		attendance: 72,
		avgTestScore: 65,
		attempts: 4,
		riskLevel: "medium",
		trend: "down",
		class: "CS-A",
		department: "Computer Science",
		feeStatus: "Pending",
	},
	{
		id: "3",
		rollNo: "EE003",
		name: "Rachit Gupta",
		attendance: 58,
		avgTestScore: 45,
		attempts: 6,
		riskLevel: "high",
		trend: "down",
		class: "EE-B",
		department: "Electrical Engineering",
		feeStatus: "Overdue",
	},
	{
		id: "4",
		rollNo: "ME004",
		name: "Priya Sharma",
		attendance: 88,
		avgTestScore: 82,
		attempts: 2,
		riskLevel: "low",
		trend: "up",
		class: "ME-A",
		department: "Mechanical Engineering",
		feeStatus: "Paid",
	},
	{
		id: "5",
		rollNo: "IT005",
		name: "Arjun Singh",
		attendance: 65,
		avgTestScore: 55,
		attempts: 5,
		riskLevel: "high",
		trend: "down",
		class: "IT-B",
		department: "Information Technology",
		feeStatus: "Overdue",
	},
		{
			id: "6",
			rollNo: "CE006",
			name: "Suman Yadav",
			attendance: 50,
			avgTestScore: 40,
			attempts: 7,
			riskLevel: "high",
			trend: "down",
			class: "CE-C",
			department: "Civil Engineering",
			feeStatus: "Overdue",
		},
		{
			id: "7",
			rollNo: "EC007",
			name: "Rahul Verma",
			attendance: 60,
			avgTestScore: 48,
			attempts: 6,
			riskLevel: "high",
			trend: "down",
			class: "EC-A",
			department: "Electronics",
			feeStatus: "Pending",
		},
];

interface DashboardPageProps {
	onLogout: () => void;
}

export default function DashboardPage({ onLogout }: DashboardPageProps) {
	const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
	const [showProfile, setShowProfile] = useState(false);
	const [searchTerm, setSearchTerm] = useState("");
	const [filterRisk, setFilterRisk] = useState<string>("all");
	const navigate = useNavigate();
	const studentsWithAI = useAIPredictions(mockStudents);
	const filteredStudents = useMemo(() => {
		return studentsWithAI.filter((student) => {
			const matchesSearch =
				student.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
				student.department.toLowerCase().includes(searchTerm.toLowerCase());
			const matchesFilter =
				filterRisk === "all" || student.riskLevel === filterRisk;
			return matchesSearch && matchesFilter;
		});
	}, [studentsWithAI, searchTerm, filterRisk]);

	// Calculate risk statistics
	const totalStudents = studentsWithAI.length;
	const lowRisk = studentsWithAI.filter((s) => s.riskLevel === "low").length;
	const mediumRisk = studentsWithAI.filter(
		(s) => s.riskLevel === "medium"
	).length;
	const highRisk = studentsWithAI.filter((s) => s.riskLevel === "high").length;

	if (selectedStudent) {
		return (
			<div className="min-h-screen bg-background p-6">
				<StudentDetailView
					student={selectedStudent}
					onBack={() => setSelectedStudent(null)}
				/>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-background">
			{/* Header */}
			<motion.header
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="bg-card border-b border-border shadow-soft"
			>
				<div className="max-w-7xl mx-auto px-6 py-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-4">
												<img
													src="/Raah.png"
													alt="RAAH logo"
													className="w-12 h-12 object-contain"
												/>
							<div>
								<h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
									RAAH - Rise Above Academic Hurdles
								</h1>
								<p className="text-muted-foreground">
									Monitor and assess student dropout risk
								</p>
							</div>
						</div>
						{/* Profile avatar & dropdown */}
						<div className="relative">
							<button
								aria-label="Open profile"
								className="rounded-full hover:ring-2 hover:ring-primary/30 focus:outline-none"
								onClick={() => setShowProfile((s) => !s)}
							>
								<Avatar>
									<AvatarImage src="/mentor-photo.jpg" alt="Mentor avatar" />
									<AvatarFallback>R</AvatarFallback>
								</Avatar>
							</button>

							{showProfile && (
								<div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-md shadow-lg p-4 z-20">
									<div className="flex items-center gap-3 mb-3">
										<Avatar>
											<AvatarImage
												src="/mentor-photo.jpg"
												alt="Mentor avatar"
											/>
											<AvatarFallback>R</AvatarFallback>
										</Avatar>
										<div>
											<div className="font-semibold">Dr. Pallavi Rana</div>
											<div className="text-sm text-muted-foreground">
												Computer Science
											</div>
										</div>
									</div>
									<div className="text-sm text-muted-foreground space-y-1 mb-3">
										<div>Age: 22</div>
										<div>Section: CS-A</div>
										<div>Phone: +91-9876543210</div>
										<div>Email: pallavi.rana05@gmail.com</div>
									</div>
									<div className="flex justify-end">
										<Button
											variant="ghost"
											className="mr-2"
											onClick={() => setShowProfile(false)}
										>
											Close
										</Button>
										<Button onClick={() => {
											onLogout();
											navigate("/auth?mode=login");
										}} variant="destructive">
											Logout
										</Button>
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			</motion.header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
				{/* Risk Overview Cards */}
				<RiskOverviewCards
					totalStudents={totalStudents}
					lowRisk={lowRisk}
					mediumRisk={mediumRisk}
					highRisk={highRisk}
				/>

				{/* Student Table */}
				<StudentTable
					students={filteredStudents}
					onStudentClick={setSelectedStudent}
					searchTerm={searchTerm}
					setSearchTerm={setSearchTerm}
					filterRisk={filterRisk}
					setFilterRisk={setFilterRisk}
				/>

				{/* Notifications Panel */}
				<NotificationsPanel students={filteredStudents} />
			</main>
		</div>
	);
}
