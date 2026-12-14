# Clickable Prototype

## Overview

A clickable HTML prototype of all TaxFixx screens, based on the
[mockups](../mockups/README.md). It runs completely in the browser,
uses only sample data and stores the state only in the local browser
(localStorage). No data is sent anywhere.

## How to open

Download [`taxfix_prototype.html`](./taxfix_prototype.html) and open it
in a browser. The bar at the top switches between Desktop, Tablet (834)
and Phone (390).

## Implemented Functionality

| Screen / Function          | User Story        |
|----------------------------|-------------------|
| Welcome, How it works, What you need | Introduction |
| My tax returns (open, continue, delete) | US-10 |
| Tax year & variant (E 1a / E 1a-K), dialog when switching variant | US-01 |
| Questionnaire with EUR input, validation and rounding | US-02 |
| Skip questions, return later | US-04 |
| Review with list of missing answers and "Ergänzen" jump | US-05 |
| Preliminary calculation and mapping to E 1 / Beilage | US-06, US-07 |
| Data overview with first confirmation | US-08 |
| PDF export (combined / separate) with second confirmation | US-09 |
| Save, continue later, technical error dialog | US-10, General rule |
| States and dialogs (delete, leave, empty state, invalid input) | General rule |

Note: the calculation is only an example (income minus expenses) and not a
binding tax calculation. No real PDF file is generated in the prototype.
