# Customer Data Profiling Backend

## Overview

This project is a Real Estate Lead Profiling and Management System backend application built using Node.js, TypeScript, Express, and Inversify.

The application imports lead data from a JSON file, validates and cleans the data, identifies duplicate leads, generates profiling metrics, and exposes REST APIs for lead analysis and retrieval.

---

## Features

### Lead Data Import

* Reads lead data from a JSON file.
* Supports lead information such as:

  * Lead ID
  * Name
  * Phone Number
  * Email
  * Property Type (Sale / Rental)
  * Budget
  * Location
  * Preferred Property Type
  * Contact Date
  * Inquiry Notes

### Data Validation & Cleaning

* Validates email format.
* Validates phone number format.
* Filters invalid records.
* Standardizes and processes lead data.

### Duplicate Detection

* Identifies duplicate leads using phone number as the unique identifier.
* Removes duplicate records during analysis.

### Lead Profiling Metrics

* Total Leads
* Valid Leads
* Invalid Leads
* Unique Leads
* Duplicate Leads
* Unique Locations Count
* Average Rental Budget
* Average Sale Budget

### Data Storage

* Stores analyzed results in a JSON file.
* Generates `analyzed-leads.json` after analysis.

---

## Tech Stack

* Node.js
* TypeScript
* Express.js
* InversifyJS
* File System (fs)

---

## Installation

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run start:dev
```

Server runs on:

```text
http://localhost:8000
```

---

## Project Structure

```text
src/
│
├── controllers/
│   ├── user.controller.ts
│   └── lead.controller.ts
│
├── services/
│   ├── user.service.ts
│   └── lead.service.ts
│
├── utils/
│   └── validation.ts
│
├── data/
│   ├── sample_lead_data.json
│   └── analyzed-leads.json
│
├── entities/
│   └── Lead.ts
│
└── app.ts

inversify.config.ts
```

---

## API Endpoints

### Analyze Lead Data

**Endpoint**

```http
POST /leads/analyze
```

**Description**

* Reads lead data from JSON file.
* Validates email and phone number.
* Removes duplicate leads based on phone number.
* Generates profiling metrics.
* Saves analyzed results to `analyzed-leads.json`.

**Sample Response**

```json
{
  "summary": {
    "totalRecords": 48,
    "validRecords": 48,
    "invalidRecords": 0,
    "uniqueRecords": 45,
    "duplicateRecords": 3,
    "uniqueLocations": 27,
    "avgRentalBudget": 1788.64,
    "avgSaleBudget": 449347.83
  }
}
```

---

### Get Lead By Phone Number

**Endpoint**

```http
GET /leads/:phone
```

**Example**

```http
GET /leads/+12345670001
```

**Sample Response**

```json
{
  "lead_id": 1,
  "name": "John Doe",
  "phone": "+12345670001",
  "email": "johndoe1@example.com",
  "property_type": "sale",
  "budget": 300000,
  "location": "Los Angeles",
  "preferred_property_type": "house",
  "contact_date": "2024-01-05",
  "inquiry_notes": "Looking for a single-family house in a quiet neighborhood."
}
```

---

### Get Lead Summary

**Endpoint**

```http
GET /leads/summary/all
```

**Description**

Returns lead profiling metrics generated during analysis.

**Sample Response**

```json
{
  "totalRecords": 48,
  "validRecords": 48,
  "invalidRecords": 0,
  "uniqueRecords": 45,
  "duplicateRecords": 3,
  "uniqueLocations": 27,
  "avgRentalBudget": 1788.64,
  "avgSaleBudget": 449347.83
}
```

---

## Validation Rules

### Email Validation

Valid email format is required.

Example:

```text
johndoe@example.com
```

### Phone Validation

Phone numbers must follow international format.

Example:

```text
+12345670001
```

---

## Assumptions

* Phone number is considered the unique identifier for duplicate detection.
* Only valid records are used for profiling metrics.
* Analyzed data is stored locally in JSON format.
* Metrics are generated after duplicate removal.

---

## Author

Pawan Singh
