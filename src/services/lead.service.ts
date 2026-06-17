import { injectable } from "inversify";
import fs from "fs";
import path from "path";
import { isValidEmail, isValidPhone } from "../utils/validation";

@injectable()
export class LeadService {

    analyzeLeads() {

        try {
            const filePath = path.join(
                process.cwd(),
                "src",
                "data",
                "sample_lead_data.json"
            );

            const leads = JSON.parse(
                fs.readFileSync(filePath, "utf-8")
            );

            const validLeads = leads.filter(
                (lead: any) =>
                    isValidEmail(lead.email) &&
                    isValidPhone(lead.phone)
            );

            const invalidLeads = leads.filter(
                (lead: any) =>
                    !isValidEmail(lead.email) ||
                    !isValidPhone(lead.phone)
            );

            const phoneSet = new Set();

            const uniqueLeads = validLeads.filter((lead: any) => {

                if (phoneSet.has(lead.phone)) {
                    return false;
                }

                phoneSet.add(lead.phone);

                return true;
            });
            const duplicateRecords = validLeads.length - uniqueLeads.length;

            const uniqueLocations = new Set(uniqueLeads.map((lead: any) => lead.location)).size;

            const rentalLeads = uniqueLeads.filter((lead: any) => lead.property_type === "rental");

            const saleLeads = uniqueLeads.filter((lead: any) => lead.property_type === "sale");

            const avgRentalBudget = rentalLeads.reduce((sum: number, lead: any) => sum + lead.budget, 0) / rentalLeads.length;

            const avgSaleBudget = saleLeads.reduce((sum: number, lead: any) => sum + lead.budget, 0) / saleLeads.length;


            const result = {
                summary: {
                    totalRecords: leads.length,
                    validRecords: validLeads.length,
                    invalidRecords: invalidLeads.length,
                    uniqueRecords: uniqueLeads.length,
                    duplicateRecords,
                    uniqueLocations,
                    avgRentalBudget,
                    avgSaleBudget
                },
                leads: uniqueLeads
            };
            const outputPath = path.join(
                process.cwd(),
                "src",
                "data",
                "analyzed-leads.json"
            );

            fs.writeFileSync(
                outputPath,
                JSON.stringify(result, null, 2)
            );
            return result;

        } catch (error) {
            return {
                message: "Something went wrong"
            };
        }


    }

    getLeadByPhone(phone: string) {
        try {
            const filePath = path.join(
                process.cwd(),
                "src",
                "data",
                "analyzed-leads.json"
            );

            const analyzedData = JSON.parse(
                fs.readFileSync(filePath, "utf8")
            );

            const lead = analyzedData.leads.find(
                (item: any) => item.phone === phone
            );

            if (!lead) {
                return {
                    message: "Lead not found"
                };
            }

            return lead;
        } catch (error) {
            return {
                message: "Something went wrong"
            };
        }
    }

    getLeadSummary() {

        const filePath = path.join(
            process.cwd(),
            "src",
            "data",
            "analyzed-leads.json"
        );

        const analyzedData = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        return analyzedData.summary;
    }
}