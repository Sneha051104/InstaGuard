// import React, { useState } from "react";
// import { Button } from "../components/ui/button";
// import { Input } from "../components/ui/input";
// import { Label } from "../components/ui/label";
// import { Textarea } from "../components/ui/textarea";
// import { Switch } from "../components/ui/switch";
// import { Search } from "lucide-react";

// export default function ProfileInputForm({ onSubmit, isAnalyzing }) {
//   const [formData, setFormData] = useState({
//     username: "",
//     followers_count: "",
//     following_count: "",
//     posts_count: "",
//     bio: "",
//     profile_picture_url: "",
//     has_profile_picture: true,
//     is_verified: false,
//     is_private: false,
//     has_external_url: false,
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit({
//       ...formData,
//       followers_count: parseInt(formData.followers_count) || 0,
//       following_count: parseInt(formData.following_count) || 0,
//       posts_count: parseInt(formData.posts_count) || 0,
//     });
//   };

//   const handleChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       <div className="space-y-2">
//         <Label htmlFor="username" className="text-slate-700 font-medium">
//           Username *
//         </Label>
//         <Input
//           id="username"
//           value={formData.username}
//           onChange={(e) => handleChange("username", e.target.value)}
//           placeholder="e.g., johndoe123"
//           required
//           className="border-slate-300"
//         />
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="space-y-2">
//           <Label htmlFor="followers" className="text-slate-700 font-medium">
//             Followers Count *
//           </Label>
//           <Input
//             id="followers"
//             type="number"
//             value={formData.followers_count}
//             onChange={(e) => handleChange("followers_count", e.target.value)}
//             placeholder="e.g., 1500"
//             required
//             min="0"
//             className="border-slate-300"
//           />
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="following" className="text-slate-700 font-medium">
//             Following Count *
//           </Label>
//           <Input
//             id="following"
//             type="number"
//             value={formData.following_count}
//             onChange={(e) => handleChange("following_count", e.target.value)}
//             placeholder="e.g., 500"
//             required
//             min="0"
//             className="border-slate-300"
//           />
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="posts" className="text-slate-700 font-medium">
//             Posts Count *
//           </Label>
//           <Input
//             id="posts"
//             type="number"
//             value={formData.posts_count}
//             onChange={(e) => handleChange("posts_count", e.target.value)}
//             placeholder="e.g., 25"
//             required
//             min="0"
//             className="border-slate-300"
//           />
//         </div>
//       </div>

//       <div className="space-y-2">
//         <Label htmlFor="bio" className="text-slate-700 font-medium">
//           Bio / Description
//         </Label>
//         <Textarea
//           id="bio"
//           value={formData.bio}
//           onChange={(e) => handleChange("bio", e.target.value)}
//           placeholder="Profile biography or description"
//           rows={3}
//           className="border-slate-300"
//         />
//       </div>

//       <div className="space-y-2">
//         <Label htmlFor="profile_pic" className="text-slate-700 font-medium">
//           Profile Picture URL (optional)
//         </Label>
//         <Input
//           id="profile_pic"
//           value={formData.profile_picture_url}
//           onChange={(e) => handleChange("profile_picture_url", e.target.value)}
//           placeholder="https://..."
//           className="border-slate-300"
//         />
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-lg">
//         <div className="flex items-center justify-between">
//           <Label htmlFor="has_pic" className="text-slate-700 font-medium cursor-pointer">
//             Has Profile Picture
//           </Label>
//           <Switch
//             id="has_pic"
//             checked={formData.has_profile_picture}
//             onCheckedChange={(checked) => handleChange("has_profile_picture", checked)}
//           />
//         </div>

//         <div className="flex items-center justify-between">
//           <Label htmlFor="verified" className="text-slate-700 font-medium cursor-pointer">
//             Verified Account
//           </Label>
//           <Switch
//             id="verified"
//             checked={formData.is_verified}
//             onCheckedChange={(checked) => handleChange("is_verified", checked)}
//           />
//         </div>

//         <div className="flex items-center justify-between">
//           <Label htmlFor="private" className="text-slate-700 font-medium cursor-pointer">
//             Private Account
//           </Label>
//           <Switch
//             id="private"
//             checked={formData.is_private}
//             onCheckedChange={(checked) => handleChange("is_private", checked)}
//           />
//         </div>

//         <div className="flex items-center justify-between">
//           <Label htmlFor="external_url" className="text-slate-700 font-medium cursor-pointer">
//             Has External URL
//           </Label>
//           <Switch
//             id="external_url"
//             checked={formData.has_external_url}
//             onCheckedChange={(checked) => handleChange("has_external_url", checked)}
//           />
//         </div>
//       </div>

//       <Button
//         type="submit"
//         className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-6 text-lg font-semibold shadow-lg"
//         disabled={isAnalyzing}
//       >
//         <Search className="w-5 h-5 mr-2" />
//         Analyze Profile
//       </Button>
//     </form>
//   );
// }