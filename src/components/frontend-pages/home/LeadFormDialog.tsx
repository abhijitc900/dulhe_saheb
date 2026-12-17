"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiCall } from "@/utils/callApi";
import { X } from "lucide-react";
import Image from "next/image";

interface StateItem {
  _id: string;
  name: string;
  code: string;
  country: string;
}
interface StateItem {
  _id: string;
  name: string;
  code: string;
  country: string;
}

interface StateResponse {
  data: {
    data: StateItem[];
  };
}

interface Props {
  headerTitle?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: any;
  location: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  checkValidation: (key: string, value: string) => void;
  validationError: {
    phone_number: string | null;
    name: string | null;
    address: string | null;
    email?: string | null;
  };
  handleSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}
interface response {
  data: {
    data: {};
  };
}
const LeadFormDialog = ({
  // headerTitle = "Submit your inquiry",
  open,
  onOpenChange,
  formData,
  setFormData,
  checkValidation,
  validationError,
  handleSubmit,
  location,
  loading,
}: Props) => {
  const [states, setStates] = useState<StateItem[]>([]);

  const set = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value,
    }));

    checkValidation(field, value);
  };
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  // const callStateApi = async () => {
  //   try {
  //     const response = await apiCall<StateResponse>("/api/states", {
  //       method: "GET",
  //     });

  //     console.log("State API Response:", response);

  //     // Adjust according to your apiCall helper response
  //     const stateData = response?.data?.data || response?.data || [];

  //     setStates(Array.isArray(stateData) ? stateData : []);
  //   } catch (error) {
  //     console.error("Error fetching states:", error);
  //   }
  // };

  // useEffect(() => {
  //   callStateApi();
  // }, []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="fixed bottom-0 left-0 right-0 top-0 flex items-center justify-center overflow-auto p-2">
        <div className="leadformmodal relative m-auto w-full">
          <div className="leadformbody">
            <div className="modallt">
              <Image
                src="/images/modal-left-image.webp"
                alt=""
                width={400}
                height={160}
                className="h-auto w-full"
              />
              <div className="modalltinner">
                <div className="w-full text-center">
                  <h2>
                    wear the color <span>of fearlessness</span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="modalrt">
              <div className="modalrtinner">
                <div className="flex justify-between">
                  <div className="section-heading">
                    <h2>
                      Start Your<span>Wedding Journey</span>
                    </h2>
                  </div>
                  {location === "others" && (
                    <span
                      className="modal-close-btn"
                      onClick={() => onOpenChange(false)}
                    >
                      <X />
                    </span>
                  )}
                </div>
                <form onSubmit={handleSubmit} className="">
                  {/* Name */}
                  <div className="form-group">
                    <label>
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      className="form-control"
                      value={formData.name || ""}
                      placeholder="Enter your full name"
                      onChange={(e) => set("name", e.target.value)}
                      required
                    />
                    {validationError?.name && (
                      <span className="text-sm text-red-500">
                        {validationError.name}
                      </span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="form-group">
                    <label>
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="tel"
                      value={formData.phone_number || ""}
                      placeholder="Enter 10-digit phone number"
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");
                        set("phone_number", value);
                      }}
                      maxLength={10}
                      required
                    />

                    {validationError?.phone_number && (
                      <span className="text-sm text-red-500">
                        {validationError.phone_number}
                      </span>
                    )}
                  </div>

                  {/* State */}
                  {/* <div>
                    <Label>State *</Label>

                    <select
                      value={formData.state || ""}
                      onChange={(e) =>
                        set("state", e.target.value)
                      }
                      className="w-full h-10 px-3 border rounded-md bg-background"
                      required
                    >
                      <option value="">
                        Select State
                      </option>

                      {states.map((item) => (
                        <option
                          key={item._id}
                          value={item._id}
                        >
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div> */}

                  {/* Email */}
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      className="form-control"
                      value={formData.email || ""}
                      placeholder="Enter your email address"
                      onChange={(e) => set("email", e.target.value)}
                    />
                    {validationError?.email && (
                      <span className="text-sm text-red-500">
                        {validationError.email}
                      </span>
                    )}
                  </div>

                  {/* Address */}
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      className="form-control"
                      value={formData.address || ""}
                      placeholder="Enter your location"
                      onChange={(e) => set("address", e.target.value)}
                    />
                  </div>

                  {/* Submit */}
                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="theme-btn"
                      disabled={loading}
                    >
                      {loading ? "Saving..." : "Continue"}
                    </button>
                  </div>
                </form>
              </div>
              <div className="modal-img">
                <Image
                  src="/images/modal-img.webp"
                  alt=""
                  width={400}
                  height={160}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default React.memo(LeadFormDialog);
