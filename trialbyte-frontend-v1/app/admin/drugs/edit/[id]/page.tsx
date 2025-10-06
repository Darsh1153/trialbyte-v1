"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ArrowRight, Save, Loader2, Plus, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEditDrugForm } from "../context/edit-drug-form-context";
import { useToast } from "@/hooks/use-toast";

export default function EditDrugPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { formData, updateField, saveDrug, isLoading, isSaving, addArrayItem, removeArrayItem, updateArrayItem } = useEditDrugForm();
  const drugId = params.id as string;

  const [currentTab, setCurrentTab] = useState(1);
  const [isSavingStep, setIsSavingStep] = useState(false);

  const totalTabs = 7;

  const tabs = [
    { id: 1, name: "Overview" },
    { id: 2, name: "Dev Status" },
    { id: 3, name: "Drug Activity" },
    { id: 4, name: "Development" },
    { id: 5, name: "Other Sources" },
    { id: 6, name: "Licensing & Marketing" },
    { id: 7, name: "Logs" },
  ];

  const handleSaveAndContinue = async () => {
    try {
      setIsSavingStep(true);
      await saveDrug(drugId);
      if (currentTab < totalTabs) {
        setCurrentTab(currentTab + 1);
      }
    } catch (error) {
      console.error("Error saving drug:", error);
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSavingStep(false);
    }
  };

  const handleSaveAndExit = async () => {
    try {
      setIsSavingStep(true);
      await saveDrug(drugId);
      router.push("/admin/drugs");
      toast({
        title: "Success",
        description: "Drug updated successfully!",
        duration: 5000,
      });
    } catch (error) {
      console.error("Error saving drug:", error);
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSavingStep(false);
    }
  };

  const handleNextTab = () => {
    if (currentTab < totalTabs) {
      setCurrentTab(currentTab + 1);
    }
  };

  const handlePreviousTab = () => {
    if (currentTab > 1) {
      setCurrentTab(currentTab - 1);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#EAF8FF] to-white p-6">
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center space-x-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="text-lg">Loading drug data...</span>
          </div>
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (currentTab) {
      case 1:
        return renderOverviewTab();
      case 2:
        return renderDevStatusTab();
      case 3:
        return renderActivityTab();
      case 4:
        return renderDevelopmentTab();
      case 5:
        return renderOtherSourcesTab();
      case 6:
        return renderLicensingTab();
      case 7:
        return renderLogsTab();
      default:
        return renderOverviewTab();
    }
  };

  const renderOverviewTab = () => {
    const form = formData.overview;
    
    const addAttachment = () => addArrayItem("overview", "attachments", "");
    const removeAttachment = (index: number) => removeArrayItem("overview", "attachments", index);
    const updateAttachment = (index: number, value: string) => updateArrayItem("overview", "attachments", index, value);

    const addLink = () => addArrayItem("overview", "links", "");
    const removeLink = (index: number) => removeArrayItem("overview", "links", index);
    const updateLink = (index: number, value: string) => updateArrayItem("overview", "links", index, value);

    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Drug Name - Lab code</Label>
              <Input
                placeholder="Enter"
                value={form.drug_name}
                onChange={(e) => updateField("overview", "drug_name", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Generic Name</Label>
              <Input
                placeholder="Enter"
                value={form.generic_name}
                onChange={(e) => updateField("overview", "generic_name", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Other Name</Label>
              <Input
                placeholder="Enter"
                value={form.other_name}
                onChange={(e) => updateField("overview", "other_name", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Primary Name</Label>
              <Select
                value={form.primary_name}
                onValueChange={(value) => updateField("overview", "primary_name", value)}
              >
                <SelectTrigger className="h-10 border-gray-300">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Primary</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Global Status</Label>
              <Input
                placeholder="Enter"
                value={form.global_status}
                onChange={(e) => updateField("overview", "global_status", e.target.value)}
                className="h-10 border-gray-300"
              />
            </div>
            <div className="space-y-2">
              <Label>Development Status</Label>
              <Select
                value={form.development_status}
                onValueChange={(value) => updateField("overview", "development_status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="preclinical">Preclinical</SelectItem>
                  <SelectItem value="phase1">Phase I</SelectItem>
                  <SelectItem value="phase2">Phase II</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Drug Summary</Label>
            <Textarea
              rows={4}
              placeholder="Enter summary"
              value={form.drug_summary}
              onChange={(e) => updateField("overview", "drug_summary", e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Originator</Label>
              <Input
                placeholder="Enter"
                value={form.originator}
                onChange={(e) => updateField("overview", "originator", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Other Active Companies</Label>
              <Select
                value={form.other_active_companies}
                onValueChange={(value) => updateField("overview", "other_active_companies", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="company-a">Company A</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Therapeutic Area</Label>
              <Select
                value={form.therapeutic_area}
                onValueChange={(value) => updateField("overview", "therapeutic_area", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oncology">Oncology</SelectItem>
                  <SelectItem value="cardiology">Cardiology</SelectItem>
                  <SelectItem value="neurology">Neurology</SelectItem>
                  <SelectItem value="pain-management">Pain Management</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Disease Type</Label>
              <Input
                placeholder="Enter"
                value={form.disease_type}
                onChange={(e) => updateField("overview", "disease_type", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Regulatory Designations</Label>
              <Select
                value={form.regulatory_designations}
                onValueChange={(value) => updateField("overview", "regulatory_designations", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fast-track">Fast Track</SelectItem>
                  <SelectItem value="breakthrough">Breakthrough</SelectItem>
                  <SelectItem value="orphan">Orphan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border p-4 space-y-4">
            <div className="font-medium">Drug Development Status</div>
            <div className="grid gap-4 sm:grid-cols-5">
              <div className="space-y-2">
                <Label>Disease Type</Label>
                <Select
                  value={formData.devStatus.disease_type}
                  onValueChange={(value) => updateField("devStatus", "disease_type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="type-a">Type A</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Therapeutic Class</Label>
                <Select
                  value={formData.devStatus.therapeutic_class}
                  onValueChange={(value) => updateField("devStatus", "therapeutic_class", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="class-a">Class A</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Company</Label>
                <Input
                  placeholder="Enter"
                  value={formData.devStatus.company}
                  onChange={(e) => updateField("devStatus", "company", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Company Type</Label>
                <Select
                  value={formData.devStatus.company_type}
                  onValueChange={(value) => updateField("devStatus", "company_type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sponsor">Sponsor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select
                  value={formData.devStatus.status}
                  onValueChange={(value) => updateField("devStatus", "status", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Add Attachments</Label>
                {form.attachments.map((v, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      placeholder="Attachment"
                      value={v}
                      onChange={(e) => updateAttachment(i, e.target.value)}
                    />
                    {i === 0 ? (
                      <Button
                        variant="outline"
                        type="button"
                        onClick={addAttachment}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        type="button"
                        onClick={() => removeAttachment(i)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Label>Add Links</Label>
                {form.links.map((v, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      placeholder="https://..."
                      value={v}
                      onChange={(e) => updateLink(i, e.target.value)}
                    />
                    {i === 0 ? (
                      <Button variant="outline" type="button" onClick={addLink}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        type="button"
                        onClick={() => removeLink(i)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Source Links</Label>
              <Input
                placeholder="Enter"
                value={form.source_links}
                onChange={(e) => updateField("overview", "source_links", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Drug Record Status</Label>
              <Select
                value={form.drug_record_status}
                onValueChange={(value) => updateField("overview", "drug_record_status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderDevStatusTab = () => {
    const form = formData.devStatus;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Development Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Disease Type</Label>
              <Select
                value={form.disease_type}
                onValueChange={(value) => updateField("devStatus", "disease_type", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select disease type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oncology">Oncology</SelectItem>
                  <SelectItem value="cardiology">Cardiology</SelectItem>
                  <SelectItem value="neurology">Neurology</SelectItem>
                  <SelectItem value="pain-management">Pain Management</SelectItem>
                  <SelectItem value="autoimmune">Autoimmune</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Therapeutic Class</Label>
              <Select
                value={form.therapeutic_class}
                onValueChange={(value) => updateField("devStatus", "therapeutic_class", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select therapeutic class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nsaid">NSAID</SelectItem>
                  <SelectItem value="antibiotic">Antibiotic</SelectItem>
                  <SelectItem value="antiviral">Antiviral</SelectItem>
                  <SelectItem value="antineoplastic">Antineoplastic</SelectItem>
                  <SelectItem value="immunosuppressant">Immunosuppressant</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Company</Label>
              <Input
                placeholder="Enter company name"
                value={form.company}
                onChange={(e) => updateField("devStatus", "company", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Company Type</Label>
              <Select
                value={form.company_type}
                onValueChange={(value) => updateField("devStatus", "company_type", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select company type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sponsor">Sponsor</SelectItem>
                  <SelectItem value="manufacturer">Manufacturer</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                  <SelectItem value="licensee">Licensee</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(value) => updateField("devStatus", "status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="discontinued">Discontinued</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Reference</Label>
              <Input
                placeholder="Enter reference"
                value={form.reference}
                onChange={(e) => updateField("devStatus", "reference", e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderActivityTab = () => {
    const form = formData.activity;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Drug Activity</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Mechanism of action</Label>
            <Select
              value={form.mechanism_of_action}
              onValueChange={(value) => updateField("activity", "mechanism_of_action", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select mechanism" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cox-inhibition">COX Inhibition</SelectItem>
                <SelectItem value="receptor-blockade">Receptor Blockade</SelectItem>
                <SelectItem value="enzyme-inhibition">Enzyme Inhibition</SelectItem>
                <SelectItem value="ion-channel-modulation">Ion Channel Modulation</SelectItem>
                <SelectItem value="dna-synthesis-inhibition">DNA Synthesis Inhibition</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Biological target</Label>
            <Input
              placeholder="Enter biological target"
              value={form.biological_target}
              onChange={(e) => updateField("activity", "biological_target", e.target.value)}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Drug Technology</Label>
            <Textarea
              rows={6}
              placeholder="Enter drug technology details"
              value={form.drug_technology}
              onChange={(e) => updateField("activity", "drug_technology", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Delivery Route</Label>
            <Select
              value={form.delivery_route}
              onValueChange={(value) => updateField("activity", "delivery_route", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select delivery route" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="oral">Oral</SelectItem>
                <SelectItem value="intravenous">Intravenous</SelectItem>
                <SelectItem value="intramuscular">Intramuscular</SelectItem>
                <SelectItem value="subcutaneous">Subcutaneous</SelectItem>
                <SelectItem value="topical">Topical</SelectItem>
                <SelectItem value="inhalation">Inhalation</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Delivery Medium</Label>
            <Select
              value={form.delivery_medium}
              onValueChange={(value) => updateField("activity", "delivery_medium", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select delivery medium" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tablet">Tablet</SelectItem>
                <SelectItem value="capsule">Capsule</SelectItem>
                <SelectItem value="liquid">Liquid</SelectItem>
                <SelectItem value="injection">Injection</SelectItem>
                <SelectItem value="cream">Cream</SelectItem>
                <SelectItem value="aerosol">Aerosol</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderDevelopmentTab = () => {
    const form = formData.development;
    
    const addAttachment = () => addArrayItem("development", "add_attachments", "");
    const removeAttachment = (index: number) => removeArrayItem("development", "add_attachments", index);
    const updateAttachment = (index: number, value: string) => updateArrayItem("development", "add_attachments", index, value);

    const addLink = () => addArrayItem("development", "add_links", "");
    const removeLink = (index: number) => removeArrayItem("development", "add_links", index);
    const updateLink = (index: number, value: string) => updateArrayItem("development", "add_links", index, value);

    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Development Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Preclinical Status</Label>
              <Select
                value={form.preclinical}
                onValueChange={(value) => updateField("development", "preclinical", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="planned">Planned</SelectItem>
                  <SelectItem value="not-started">Not Started</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Development Status</Label>
              <Select
                value={form.status}
                onValueChange={(value) => updateField("development", "status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="preclinical">Preclinical</SelectItem>
                  <SelectItem value="phase1">Phase I</SelectItem>
                  <SelectItem value="phase2">Phase II</SelectItem>
                  <SelectItem value="phase3">Phase III</SelectItem>
                  <SelectItem value="nda">NDA Submitted</SelectItem>
                  <SelectItem value="market">Market</SelectItem>
                  <SelectItem value="discontinued">Discontinued</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Sponsor</Label>
              <Input
                placeholder="Enter sponsor name"
                value={form.sponsor}
                onChange={(e) => updateField("development", "sponsor", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Trial ID</Label>
              <Input
                placeholder="Enter trial ID"
                value={form.trial_id}
                onChange={(e) => updateField("development", "trial_id", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                placeholder="Enter title"
                value={form.title}
                onChange={(e) => updateField("development", "title", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Primary Drugs</Label>
              <Input
                placeholder="Enter primary drugs"
                value={form.primary_drugs}
                onChange={(e) => updateField("development", "primary_drugs", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Reference</Label>
            <Textarea
              rows={4}
              placeholder="Enter reference information"
              value={form.reference}
              onChange={(e) => updateField("development", "reference", e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Add Attachments</Label>
              {form.add_attachments.map((v, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    placeholder="Attachment"
                    value={v}
                    onChange={(e) => updateAttachment(i, e.target.value)}
                  />
                  {i === 0 ? (
                    <Button
                      variant="outline"
                      type="button"
                      onClick={addAttachment}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      type="button"
                      onClick={() => removeAttachment(i)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <Label>Add Links</Label>
              {form.add_links.map((v, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    placeholder="https://..."
                    value={v}
                    onChange={(e) => updateLink(i, e.target.value)}
                  />
                  {i === 0 ? (
                    <Button variant="outline" type="button" onClick={addLink}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      type="button"
                      onClick={() => removeLink(i)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderOtherSourcesTab = () => {
    const form = formData.otherSources;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Other Sources & Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Pipeline Data</Label>
            <Textarea
              rows={4}
              placeholder="Enter pipeline data information..."
              value={form.pipelineData}
              onChange={(e) => updateField("otherSources", "pipelineData", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Press Releases</Label>
            <Textarea
              rows={4}
              placeholder="Enter press releases information..."
              value={form.pressReleases}
              onChange={(e) => updateField("otherSources", "pressReleases", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Publications</Label>
            <Textarea
              rows={4}
              placeholder="Enter publications information..."
              value={form.publications}
              onChange={(e) => updateField("otherSources", "publications", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderLicensingTab = () => {
    const form = formData.licencesMarketing;
    
    const addAgreementRow = () => addArrayItem("licencesMarketing", "agreement_rows", "");
    const removeAgreementRow = (index: number) => removeArrayItem("licencesMarketing", "agreement_rows", index);
    const updateAgreementRow = (index: number, value: string) => updateArrayItem("licencesMarketing", "agreement_rows", index, value);

    const addLicensingAvailabilityRow = () => addArrayItem("licencesMarketing", "licensing_availability_rows", "");
    const removeLicensingAvailabilityRow = (index: number) => removeArrayItem("licencesMarketing", "licensing_availability_rows", index);
    const updateLicensingAvailabilityRow = (index: number, value: string) => updateArrayItem("licencesMarketing", "licensing_availability_rows", index, value);

    const addMarketingApprovalsRow = () => addArrayItem("licencesMarketing", "marketing_approvals_rows", "");
    const removeMarketingApprovalsRow = (index: number) => removeArrayItem("licencesMarketing", "marketing_approvals_rows", index);
    const updateMarketingApprovalsRow = (index: number, value: string) => updateArrayItem("licencesMarketing", "marketing_approvals_rows", index, value);

    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Licensing & Marketing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Agreement Type</Label>
              <Select
                value={form.agreement}
                onValueChange={(value) => updateField("licencesMarketing", "agreement", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agreement type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="proprietary">Proprietary</SelectItem>
                  <SelectItem value="licensed">Licensed</SelectItem>
                  <SelectItem value="partnership">Partnership</SelectItem>
                  <SelectItem value="joint-venture">Joint Venture</SelectItem>
                  <SelectItem value="distribution">Distribution</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Marketing Approvals</Label>
              <Input
                placeholder="e.g., FDA, EMA, PMDA"
                value={form.marketing_approvals}
                onChange={(e) => updateField("licencesMarketing", "marketing_approvals", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Licensing Availability</Label>
            <Textarea
              rows={4}
              placeholder="Enter licensing availability information..."
              value={form.licensing_availability}
              onChange={(e) => updateField("licencesMarketing", "licensing_availability", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Agreement Rows</Label>
            {form.agreement_rows.map((v, i) => (
              <div key={i} className="flex gap-2">
                <Input
                  placeholder="Agreement row"
                  value={v}
                  onChange={(e) => updateAgreementRow(i, e.target.value)}
                />
                {i === 0 ? (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={addAgreementRow}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => removeAgreementRow(i)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <Label>Licensing Availability Rows</Label>
            {form.licensing_availability_rows.map((v, i) => (
              <div key={i} className="flex gap-2">
                <Input
                  placeholder="Licensing availability row"
                  value={v}
                  onChange={(e) => updateLicensingAvailabilityRow(i, e.target.value)}
                />
                {i === 0 ? (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={addLicensingAvailabilityRow}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => removeLicensingAvailabilityRow(i)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <Label>Marketing Approvals Rows</Label>
            {form.marketing_approvals_rows.map((v, i) => (
              <div key={i} className="flex gap-2">
                <Input
                  placeholder="Marketing approvals row"
                  value={v}
                  onChange={(e) => updateMarketingApprovalsRow(i, e.target.value)}
                />
                {i === 0 ? (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={addMarketingApprovalsRow}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => removeMarketingApprovalsRow(i)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderLogsTab = () => {
    const form = formData.logs;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Logs & Documentation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Drug Changes Log</Label>
            <Textarea
              rows={4}
              placeholder="Enter any changes or updates to the drug..."
              value={form.drug_changes_log}
              onChange={(e) => updateField("logs", "drug_changes_log", e.target.value)}
            />
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Drug Added Date</Label>
              <Input
                type="date"
                value={form.drug_added_date}
                onChange={(e) => updateField("logs", "drug_added_date", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Last Modified Date</Label>
              <Input
                type="date"
                value={form.last_modified_date}
                onChange={(e) => updateField("logs", "last_modified_date", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Last Modified User</Label>
              <Input
                placeholder="Enter last modified user"
                value={form.last_modified_user}
                onChange={(e) => updateField("logs", "last_modified_user", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Full Review User</Label>
              <Input
                placeholder="Enter full review user"
                value={form.full_review_user}
                onChange={(e) => updateField("logs", "full_review_user", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Next Review Date</Label>
              <Input
                type="date"
                value={form.next_review_date}
                onChange={(e) => updateField("logs", "next_review_date", e.target.value)}
              />
            </div>
            <div className="space-y-2 flex items-center">
              <Label className="mr-2">Full Review</Label>
              <input
                type="checkbox"
                checked={form.full_review}
                onChange={(e) => updateField("logs", "full_review", e.target.checked)}
                className="h-4 w-4"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Notes</Label>
            <Textarea
              rows={4}
              placeholder="Enter any additional notes or documentation..."
              value={form.notes}
              onChange={(e) => updateField("logs", "notes", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EAF8FF] to-white p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Edit Drug</h1>
            <p className="text-sm text-gray-600">
              {tabs[currentTab - 1]?.name} - Step {currentTab} of {totalTabs}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => router.push("/admin/drugs")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Drugs
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-2 overflow-x-auto">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={currentTab === tab.id ? "default" : "outline"}
              onClick={() => setCurrentTab(tab.id)}
              className="whitespace-nowrap"
            >
              {tab.name}
            </Button>
          ))}
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center space-x-2">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                tab.id === currentTab
                  ? "bg-blue-600 text-white"
                  : tab.id < currentTab
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {tab.id}
            </div>
          ))}
        </div>

        {/* Tab Content */}
        {renderTabContent()}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePreviousTab}
            disabled={currentTab === 1}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={handleSaveAndExit}
              disabled={isSavingStep || isSaving}
            >
              {isSavingStep ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save & Exit
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={handleNextTab}
              disabled={currentTab === totalTabs}
            >
              Next Tab
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button
              onClick={handleSaveAndContinue}
              disabled={isSavingStep || isSaving}
            >
              {isSavingStep ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  Save & Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
