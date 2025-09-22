"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TreePine, MapPin, Shield, Flag, ExternalLink } from "lucide-react"
import Image from "next/image"

// Mock data for pending verifications
const PENDING_USERS = [
  {
    id: "3",
    user: {
      name: "Aisha Patel",
      avatar: "/woman-indian-avatar.jpg",
    },
    location: "Mumbai Urban Forest, India",
    treesPlanted: 75,
    hashCode: "9z8y7x6w5v4u",
    isVerified: false,
    credits: 375,
    timestamp: "2024-01-13T09:15:00Z",
  },
  {
    id: "6",
    user: {
      name: "Kenji Tanaka",
      avatar: "/man-asian-avatar.jpg",
    },
    location: "Mount Fuji Area, Japan",
    treesPlanted: 120,
    hashCode: "h8g7f6e5d4c3",
    isVerified: false,
    credits: 600,
    timestamp: "2024-01-10T13:30:00Z",
  }
]

const WaitlistPage = () => {
  const [visibleRows, setVisibleRows] = useState<string[]>([])
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const rowId = entry.target.getAttribute("data-row-id")
            if (rowId) {
              setVisibleRows((prev) => [...new Set([...prev, rowId])])
            }
          }
        })
      },
      { threshold: 0.1 }
    )

    const rowElements = document.querySelectorAll("[data-row-id]")
    rowElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const handleVerify = (userId: string) => {
    console.log('Verifying user:', userId)
  }

  const handleReject = (userId: string) => {
    console.log('Rejecting user:', userId)
  }

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <div className="backdrop-blur-sm border-b border-blue-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Pending Verifications
              </h1>
              <p className="text-muted-foreground mt-1">
                {PENDING_USERS.length} submissions awaiting verification
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-blue-100 shadow-lg overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-green-50 border-b border-blue-100">
                <tr>
                  <th className="text-left p-4 font-semibold text-blue-800">Contributor</th>
                  <th className="text-left p-4 font-semibold text-blue-800">Location</th>
                  <th className="text-center p-4 font-semibold text-blue-800">Trees Planted</th>
                  <th className="text-center p-4 font-semibold text-blue-800">Status</th>
                  <th className="text-center p-4 font-semibold text-blue-800">Credits</th>
                  <th className="text-left p-4 font-semibold text-blue-800">Date</th>
                  <th className="text-left p-4 font-semibold text-blue-800">Hash Code</th>
                  <th className="text-center p-4 font-semibold text-blue-800">Actions</th>
                </tr>
              </thead>
              <tbody>
                {PENDING_USERS.map((entry, index) => (
                  <tr
                    key={entry.id}
                    data-row-id={entry.id}
                    className={`border-b border-blue-50 hover:bg-blue-25 transition-all duration-300 ${
                      visibleRows.includes(entry.id) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-blue-200">
                          <Image
                            src={entry.user.avatar || "/placeholder.svg"}
                            alt={entry.user.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{entry.user.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-500" />
                        <span className="text-gray-700">{entry.location}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                        <TreePine className="h-4 w-4" />
                        {entry.treesPlanted}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        Pending Review
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <span className="font-semibold text-orange-600">{entry.credits.toLocaleString()}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-gray-600">{formatDate(entry.timestamp)}</span>
                    </td>
                    <td className="p-4">
                      <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-700">
                        {entry.hashCode}
                      </code>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 justify-center">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="bg-green-50 text-green-600 border-green-200 hover:bg-green-100"
                          onClick={() => handleVerify(entry.id)}
                        >
                          Verify
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                          onClick={() => handleReject(entry.id)}
                        >
                          Reject
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden space-y-4 p-4">
            {PENDING_USERS.map((entry, index) => (
              <div
                key={entry.id}
                data-row-id={`mobile-${entry.id}`}
                className={`bg-white rounded-lg border border-blue-100 p-4 shadow-sm transition-all duration-300 ${
                  visibleRows.includes(`mobile-${entry.id}`) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-blue-200">
                      <Image
                        src={entry.user.avatar || "/placeholder.svg"}
                        alt={entry.user.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{entry.user.name}</p>
                      <p className="text-sm text-gray-600">{formatDate(entry.timestamp)}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    Pending Review
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-500" />
                    <span className="text-gray-700">{entry.location}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                      <TreePine className="h-4 w-4" />
                      {entry.treesPlanted} trees
                    </div>
                    <span className="font-semibold text-orange-600">{entry.credits.toLocaleString()} credits</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <code className="bg-gray-100 px-2 py-1 rounded text-xs font-mono text-gray-700">
                      {entry.hashCode}
                    </code>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="bg-green-50 text-green-600 border-green-200 hover:bg-green-100"
                        onClick={() => handleVerify(entry.id)}
                      >
                        Verify
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                        onClick={() => handleReject(entry.id)}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WaitlistPage