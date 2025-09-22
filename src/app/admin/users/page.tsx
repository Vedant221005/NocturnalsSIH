"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UsersTable } from "@/components/UsersTable"
import { User } from "@/types/user"

// Mock data - replace with actual data fetching
const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatars/john.jpg",
    role: "user",
    verificationStatus: "verified",
    joinedDate: "2024-01-15",
    projectsCreated: 3,
    treesPlanted: 1500,
    credits: 7500,
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "/avatars/jane.jpg",
    role: "user",
    verificationStatus: "pending",
    joinedDate: "2024-01-20",
    projectsCreated: 1,
    treesPlanted: 500,
    credits: 2500,
    verificationDetails: {
      documentType: "national_id",
      documentNumber: "123456789",
      documentExpiry: "2025-01-20",
      submittedDate: "2024-01-20",
    },
  },
  {
    id: "3",
    name: "Bob Wilson",
    email: "bob@example.com",
    avatar: "/avatars/bob.jpg",
    role: "user",
    verificationStatus: "rejected",
    joinedDate: "2024-01-18",
    projectsCreated: 0,
    treesPlanted: 0,
    credits: 0,
    verificationDetails: {
      documentType: "passport",
      documentNumber: "P123456",
      documentExpiry: "2025-06-15",
      submittedDate: "2024-01-18",
      rejectionReason: "Document expired",
    },
  },
  {
    id: "4",
    name: "Alice Johnson",
    email: "alice@example.com",
    avatar: "/avatars/alice.jpg",
    role: "user",
    verificationStatus: "verified",
    joinedDate: "2024-02-01",
    projectsCreated: 5,
    treesPlanted: 2500,
    credits: 10000,
  },
];

// Data preparation: Create different data sets based on the required columns
// The UsersTable component will infer columns from the keys in the data objects.
const allUsers = MOCK_USERS.map(user => ({
  id: user.id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  verificationStatus: user.verificationStatus, // Include status column for 'All Users'
  joinedDate: user.joinedDate,
  actions: true,
}));

const pendingUsers = MOCK_USERS
  .filter(user => user.verificationStatus === "pending")
  .map(user => ({
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    joinedDate: user.joinedDate,
    actions: true,
  }));

const verifiedUsers = MOCK_USERS
  .filter(user => user.verificationStatus === "verified")
  .map(user => ({
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    joinedDate: user.joinedDate,
    actions: true,
  }));

const rejectedUsers = MOCK_USERS
  .filter(user => user.verificationStatus === "rejected")
  .map(user => ({
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    joinedDate: user.joinedDate,
    actions: true,
  }));

export default function ManageUsersPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  let tableData = [];
  let cardTitle = "";

  switch (activeFilter) {
    case "all":
      tableData = allUsers;
      cardTitle = "All Users";
      break;
    case "pending":
      tableData = pendingUsers;
      cardTitle = "Pending Verifications";
      break;
    case "verified":
      tableData = verifiedUsers;
      cardTitle = "Verified Users";
      break;
    case "rejected":
      tableData = rejectedUsers;
      cardTitle = "Rejected Verifications";
      break;
    default:
      tableData = allUsers;
      cardTitle = "All Users";
  }

  return (
    <div className="min-h-screen w-full flex bg-gray-50">
      {/* Side Navigation Bar */}
      <div className="w-64 bg-white border-r border-gray-200 p-4 sticky top-0 h-screen">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Filters</h2>
        <nav className="space-y-2">
          <button
            onClick={() => setActiveFilter("all")}
            className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${activeFilter === "all" ? "bg-blue-100 text-blue-700 font-medium" : "hover:bg-gray-100 text-gray-600"}`}
          >
            All Users
            <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
              {allUsers.length}
            </span>
          </button>
          <button
            onClick={() => setActiveFilter("pending")}
            className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${activeFilter === "pending" ? "bg-yellow-100 text-yellow-700 font-medium" : "hover:bg-gray-100 text-gray-600"}`}
          >
            Pending Verification
            {pendingUsers.length > 0 && (
              <span className="ml-2 rounded-full bg-yellow-200 px-2 py-0.5 text-xs text-yellow-800">
                {pendingUsers.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveFilter("verified")}
            className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${activeFilter === "verified" ? "bg-green-100 text-green-700 font-medium" : "hover:bg-gray-100 text-gray-600"}`}
          >
            Verified Users
            <span className="ml-2 rounded-full bg-green-200 px-2 py-0.5 text-xs text-green-800">
              {verifiedUsers.length}
            </span>
          </button>
          <button
            onClick={() => setActiveFilter("rejected")}
            className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${activeFilter === "rejected" ? "bg-red-100 text-red-700 font-medium" : "hover:bg-gray-100 text-gray-600"}`}
          >
            Rejected Verifications
            <span className="ml-2 rounded-full bg-red-200 px-2 py-0.5 text-xs text-red-800">
              {rejectedUsers.length}
            </span>
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          Manage Users
        </h1>
        <p className="text-muted-foreground mt-1">
          View and manage user accounts and verifications
        </p>

        <Card>
          <CardHeader>
            <CardTitle>{cardTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <UsersTable data={tableData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}