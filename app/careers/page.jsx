"use client";

import React, { useEffect, useState } from "react";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import apiClient from "@/lib/apiClient";
import {
  Briefcase,
  MapPin,
  Clock,
  Users,
  Heart,
  Award,
  Building2,
  ArrowRight,
  Mail,
  Phone,
  Globe,
} from "lucide-react";

export default function Careers() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const [application, setApplication] = useState({
    name: "",
    email: "",
    mobile: "",
    resume: null,
    experience: "",
    expectedSalary: "",
    noticePeriod: "",
  });

  // NGO Name - Change this to your actual NGO name
  const ngoName = "Hope Foundation";
  const ngoTagline = "Making a Difference, Together";

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await apiClient.get("/job");
        setJobs(response.data.jobs.filter((job) => job.status === "open"));
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Handle apply
  const handleApply = async () => {
    try {
      const formData = new FormData();
      formData.append("name", application.name);
      formData.append("email", application.email);
      formData.append("mobile", application.mobile);
      if (application.resume) {
        formData.append("resume", application.resume);
      }
      formData.append("experience", application.experience);
      formData.append("expectedSalary", application.expectedSalary);
      formData.append("noticePeriod", application.noticePeriod);

      await apiClient.post(`/job/${selectedJob._id}/apply`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Application submitted successfully!");
      setIsApplyDialogOpen(false);
      setApplication({
        name: "",
        email: "",
        mobile: "",
        resume: null,
        experience: "",
        expectedSalary: "",
        noticePeriod: "",
      });
    } catch (error) {
      console.error("Error applying:", error);
      alert("Failed to submit application.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-blue-900 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-white/10 p-4 rounded-full">
              <Heart className="w-12 h-12 text-pink-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4">{ngoName}</h1>
          <p className="text-xl text-blue-200 mb-6">{ngoTagline}</p>
          <p className="text-lg max-w-2xl mx-auto text-blue-100">
            Join us in our mission to create positive change in communities
            around the world. Together, we can make a difference.
          </p>
          <Button
            size="lg"
            className="mt-8 bg-pink-500 hover:bg-pink-600"
            onClick={() =>
              document.getElementById("open-positions").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            View Open Positions <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Why Join Us Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Join {ngoName}?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Meaningful Work</h3>
              <p className="text-gray-600">
                Be part of initiatives that directly impact lives
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Great Team</h3>
              <p className="text-gray-600">
                Work with passionate, like-minded individuals
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Growth</h3>
              <p className="text-gray-600">
                Professional development opportunities
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Flexible Work</h3>
              <p className="text-gray-600">
                Work-life balance with remote options
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Open Positions Section */}
      <div id="open-positions" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Open Positions
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Find your next role and start making a difference
          </p>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading jobs...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">
                No open positions at the moment
              </p>
              <p className="text-gray-400">
                Check back later for new opportunities
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {jobs.map((job) => (
                <Card
                  key={job._id}
                  className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-600"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="bg-blue-50">
                        {job.department}
                      </Badge>
                      <Badge variant="secondary" className="bg-green-50 text-green-700">
                        Open
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{job.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {job.location || "Remote"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 line-clamp-3 mb-4">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {job.type === "full-time" && (
                        <Badge variant="secondary">Full Time</Badge>
                      )}
                      {job.type === "part-time" && (
                        <Badge variant="secondary">Part Time</Badge>
                      )}
                      {job.salary && (
                        <Badge variant="secondary">{job.salary}</Badge>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      onClick={() => {
                        setSelectedJob(job);
                        setIsApplyDialogOpen(true);
                      }}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      Apply Now
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Have Questions?</h2>
          <p className="text-blue-200 mb-8 max-w-2xl mx-auto">
            Can't find the right position? We're always looking for talented
            people to join our team. Reach out to us!
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-pink-400" />
              <span>careers@hopefoundation.org</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-pink-400" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-pink-400" />
              <span>www.hopefoundation.org</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="py-8 bg-blue-950 text-blue-300 text-center">
        <p>© 2024 {ngoName}. All rights reserved.</p>
        <p className="text-sm mt-2">Making a difference, together.</p>
      </div>

      {/* Apply Dialog */}
      <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Apply for {selectedJob?.title}
            </DialogTitle>
            <DialogDescription>
              Fill in your details to apply for this position at {ngoName}.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Name</Label>
              <Input
                className="col-span-3"
                value={application.name}
                onChange={(e) =>
                  setApplication({ ...application, name: e.target.value })
                }
                placeholder="Your full name"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Email</Label>
              <Input
                className="col-span-3"
                type="email"
                value={application.email}
                onChange={(e) =>
                  setApplication({ ...application, email: e.target.value })
                }
                placeholder="your.email@example.com"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Mobile</Label>
              <Input
                className="col-span-3"
                value={application.mobile}
                onChange={(e) =>
                  setApplication({ ...application, mobile: e.target.value })
                }
                placeholder="Your mobile number"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Resume</Label>
              <Input
                className="col-span-3"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) =>
                  setApplication({
                    ...application,
                    resume: e.target.files[0],
                  })
                }
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Experience</Label>
              <Input
                className="col-span-3"
                value={application.experience}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    experience: e.target.value,
                  })
                }
                placeholder="Years of experience"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Expected Salary</Label>
              <Input
                className="col-span-3"
                value={application.expectedSalary}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    expectedSalary: e.target.value,
                  })
                }
                placeholder="Expected salary"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Notice Period</Label>
              <Input
                className="col-span-3"
                value={application.noticePeriod}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    noticePeriod: e.target.value,
                  })
                }
                placeholder="Notice period in days"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setIsApplyDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleApply} className="bg-blue-600 hover:bg-blue-700">
              Submit Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
