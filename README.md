# Simple Subscription Manager

A subscription management application that helps you track recurring subscriptions, manage their status, and monitor your total monthly spending.

## Features

- **View Subscriptions**: See all your subscriptions with their details
- **Add Subscriptions**: Create new subscriptions with name, monthly cost, and billing day
- **Pause/Resume**: Toggle subscription status between active and paused
- **Delete Subscriptions**: Remove subscriptions you no longer need
- **Spending Summary**: View total monthly spend (active subscriptions only)
- **Billing Tracking**: Track which day of the month each subscription bills
- **Real-time Updates**: All changes are reflected immediately in the UI

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### Adding a Subscription

1. Enter the subscription name (e.g., "Netflix", "Spotify")
2. Enter the monthly cost (e.g., 15.99)
3. Enter the billing day (1-28, the day of the month you're charged)
4. Click "Add Subscription"

**Example**: 
- Name: Netflix
- Monthly Cost: 15.99
- Billing Day: 15
- Status: Active (default)

### Managing Subscriptions

**Pause a Subscription**
- Click the "Pause" button on any active subscription
- The subscription status changes to [PAUSED]
- It will no longer count toward your total monthly spend

**Resume a Subscription**
- Click the "Resume" button on any paused subscription
- The subscription status changes to [ACTIVE]
- It will be included in your total monthly spend again

**Delete a Subscription**
- Click the "Delete" button on any subscription
- Confirm the deletion in the popup
- The subscription is permanently removed

### Understanding the Summary

The summary section at the top displays:
- **Total Monthly Spend**: Sum of all active subscription costs
- **Active Subscriptions**: Count of currently active subscriptions

Only active subscriptions count toward the total spend—paused subscriptions are excluded.

## API Endpoints

### GET /subscriptions
Returns all subscriptions.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Netflix",
    "monthlyCost": 15.99,
    "billingDay": 15,
    "status": "active"
  },
  {
    "id": 2,
    "name": "Spotify",
    "monthlyCost": 9.99,
    "billingDay": 1,
    "status": "paused"
  }
]
```

### POST /subscriptions
Create a new subscription.

**Request Body:**
```json
{
  "name": "Netflix",
  "monthlyCost": 15.99,
  "billingDay": 15
}
```

**Response:** Array of all subscriptions

### POST /subscriptions/:id/pause
Pause a subscription.

**Response:** Array of all subscriptions with updated status

### POST /subscriptions/:id/resume
Resume a paused subscription.

**Response:** Array of all subscriptions with updated status

### DELETE /subscriptions/:id
Delete a subscription.

**Response:** Array of remaining subscriptions

### GET /subscriptions/due/:day
Get subscriptions due on a specific day.

**Example:** `/subscriptions/due/15` returns all active subscriptions that bill on the 15th

**Response:**
```json
[
  {
    "id": 1,
    "name": "Netflix",
    "monthlyCost": 15.99,
    "billingDay": 15,
    "status": "active"
  }
]
```

### GET /summary
Get spending summary.

**Response:**
```json
{
  "totalMonthlyCost": 25.98,
  "activeSubscriptions": 2
}
```

## State Transitions

Subscriptions have two states:
- **active**: Subscription is currently running (counts toward total spend)
- **paused**: Subscription is temporarily disabled (does not count toward total spend)

State flow:
```
[created] → active
active ⟷ paused (toggle with pause/resume buttons)
[any state] → [deleted] (permanent removal)
```

## Domain Logic

### Subscription Model
```javascript
{
  id: number,           // Auto-incrementing unique identifier
  name: string,         // Subscription name
  monthlyCost: number,  // Cost per month
  billingDay: number,   // Day of month (1-28) when billed
  status: string        // "active" or "paused"
}
```

### Aggregation Rules
- Total monthly spend = sum of all active subscriptions' monthlyCost
- Paused subscriptions are excluded from totals
- Active count includes only subscriptions with status === "active"

### Validation
- Subscription name is required
- Monthly cost must be greater than 0
- Billing day is optional (for display purposes)
- IDs must exist for pause/resume/delete operations

## Technical Details

- **Backend**: Express.js
- **Frontend**: Vanilla JavaScript
- **Storage**: In-memory (data is lost on server restart)
- **Port**: 3000

## Example Scenarios

### Scenario 1: Managing Monthly Budget
1. Add all subscriptions (Netflix $15.99, Spotify $9.99, Gym $50)
2. View summary: Total = $75.98, Active = 3
3. Pause Gym during winter: Total = $25.98, Active = 2
4. Resume Gym in spring: Total = $75.98, Active = 3

### Scenario 2: Tracking Billing Days
1. Add subscriptions with different billing days
2. Query `/subscriptions/due/15` to see what bills on the 15th
3. Plan cash flow based on billing schedules

### Scenario 3: Cost Optimization
1. View total monthly spend
2. Identify expensive subscriptions
3. Pause rarely-used subscriptions
4. Monitor reduced total spend

## Notes

This is a simple implementation without:
- Authentication
- Data persistence (restarts clear data)
- Advanced styling
- Unit tests
- Payment integration
- Annual billing support (bonus feature not implemented)
- Email notifications for upcoming bills
- Multi-user support
- Subscription categories/tags
- Usage tracking

## What This Tests

- **State Transitions**: Managing active/paused states with clear transitions
- **Aggregations**: Calculating totals with proper filtering (active only)
- **Clean Domain Logic**: Separation of concerns, clear data models, business rules
- **CRUD Operations**: Create, Read, Update (status), Delete
- **Validation**: Input validation and error handling
