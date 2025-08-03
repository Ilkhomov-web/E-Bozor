"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { LogOut, Edit, Save, X } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function ProfileComponent() {
    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [userData, setUserData] = useState({
        name: "John Doe",
        avatar: "/avatars/avatar-s.png",
    })
    const [editName, setEditName] = useState(userData.name)

    const handleSave = () => {
        setUserData({ ...userData, name: editName })
        setIsEditing(false)
    }

    const handleCancel = () => {
        setEditName(userData.name)
        setIsEditing(false)
    }

    return (
        <>
            <header className="w-full  ">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Right side - Language selector and Profile */}
                    <div className="flex items-center space-x-4">

                        {/* Profile Sheet Trigger */}
                        <Sheet open={isProfileOpen} onOpenChange={setIsProfileOpen}>
                            <SheetTrigger asChild>
                                <div className="p-1 rounded-full cursor-pointer hover:bg-transparent focus:outline-none">
                                    <Avatar className="w-8 h-8 relative z-10">
                                        <AvatarImage
                                            src="/avatars/avatar-s.png"
                                            alt="Profile"
                                            className="z-10"
                                        />
                                        <AvatarFallback
                                            className="bg-gray-100 text-gray-700 text-sm absolute inset-0 z-0 pointer-events-none"
                                        >
                                            {userData.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                            </SheetTrigger>

                            <SheetContent side="right" className="w-[320px] p-0 bg-white">
                                <div className="h-full flex flex-col">
                                    {/* Header */}
                                    <SheetHeader className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-slate-50 to-gray-50">
                                        <SheetTitle className="text-left">Profile</SheetTitle>
                                    </SheetHeader>

                                    {/* Profile Content */}
                                    <div className="flex-1 flex flex-col">
                                        <div className="px-6 py-8">
                                            {/* Avatar */}
                                            <div className="text-center mb-6">
                                                <Avatar className="w-20 h-20 mx-auto shadow-lg ring-4 ring-white">
                                                    <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                                                    <AvatarFallback className="text-lg font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                                                        {userData.name
                                                            .split(" ")
                                                            .map((n) => n[0])
                                                            .join("")}
                                                    </AvatarFallback>
                                                </Avatar>
                                            </div>

                                            {!isEditing ? (
                                                // View Mode
                                                <div className="text-center space-y-4">
                                                    <div>
                                                        <h2 className="text-xl font-semibold text-gray-900">{userData.name}</h2>
                                                    </div>

                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => setIsEditing(true)}
                                                        className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 hover:from-blue-100 hover:to-purple-100 text-gray-700"
                                                    >
                                                        <Edit className="w-4 h-4 mr-2" />
                                                        Edit Name
                                                    </Button>
                                                </div>
                                            ) : (
                                                // Edit Mode
                                                <div className="space-y-6">
                                                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
                                                        <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2 block">
                                                            Full Name
                                                        </Label>
                                                        <Input
                                                            id="name"
                                                            value={editName}
                                                            onChange={(e) => setEditName(e.target.value)}
                                                            className="bg-white border-blue-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                            placeholder="Enter your full name"
                                                        />
                                                    </div>

                                                    <div className="flex gap-3">
                                                        <Button
                                                            onClick={handleSave}
                                                            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg"
                                                        >
                                                            <Save className="w-4 h-4 mr-2" />
                                                            Save
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            onClick={handleCancel}
                                                            className="flex-1 border-gray-300 hover:bg-gray-50 bg-transparent"
                                                        >
                                                            <X className="w-4 h-4 mr-2" />
                                                            Cancel
                                                        </Button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Spacer */}
                                        <div className="flex-1"></div>

                                        {/* Sign Out Button */}
                                        {!isEditing && (
                                            <div className="m-4 mt-auto">
                                                <Separator className="mb-4" />
                                                <Button
                                                    variant="ghost"
                                                    className="w-full justify-center gap-3 text-red-600 hover:text-red-700 hover:bg-red-100 transition-colors duration-200 font-medium"
                                                    onClick={() => {
                                                        console.log("Signing out...")
                                                        setIsProfileOpen(false)
                                                    }}
                                                >
                                                    <LogOut size={18} />
                                                    <span>Logout</span>
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </header>
        </>
    )
}
