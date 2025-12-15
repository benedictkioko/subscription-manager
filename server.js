const express = require('express');
const app = express();

// init
const PORT = 3000;

app.use(express.json()); //to accept json data
app.use(express.static('public')); //to serve static files

let subscriptions = [];
let nextId = 1;


// routes
app.get('/subscriptions', (req, res) =>{
    res.json(subscriptions);
});

app.post('/subscriptions', (req, res) => {
    const { name, monthlyCost, billingDay } = req.body;

    if(!name || monthlyCost <= 0){
        return res.status(400).json({error: 'Invalid subscription data'});
    }

    const subscription = { id: nextId++, name, monthlyCost, billingDay, status: "active", };
    subscriptions.push(subscription);

    res.json(subscriptions);
});

app.post('/subscriptions/:id/pause', (req, res) => {
    const id = parseInt(req.params.id);
    const subscription = subscriptions.find(sub => sub.id === id);

    if(!subscription){
        return res.status(404).json({error: 'Subscription not found'});
    }

    subscription.status = 'paused';
    res.json(subscriptions);
});

app.post('/subscriptions/:id/resume', (req, res) => {
    const id = parseInt(req.params.id);
    const subscription = subscriptions.find(sub => sub.id === id);

    if(!subscription){
        return res.status(404).json({error: 'Subscription not found'});
    }

    subscription.status = 'active';
    res.json(subscriptions);
});

app.get('/subscriptions/due/:day', (req, res) => {
    const day = parseInt(req.params.day);
    const dueSubscriptions = subscriptions.filter(sub => sub.billingDay === day && sub.status === 'active');
    res.json(dueSubscriptions);
});

app.delete('/subscriptions/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = subscriptions.findIndex(sub => sub.id === id);

    if(index === -1){
        return res.status(404).json({error: 'Subscription not found'});
    }
    
    subscriptions.splice(index, 1);
    res.json(subscriptions);
}
);

app.get('/summary', (req, res) => {
    const totalMonthlyCost = subscriptions
        .filter(sub => sub.status === 'active')
        .reduce((sum, sub) => sum + sub.monthlyCost, 0);

    res.json({ totalMonthlyCost, activeSubscriptions: subscriptions.filter(sub => sub.status === 'active').length });
});

// start server
app.listen(PORT, () => {
    console.log(`Budgeting app server running on http://localhost:${PORT}`);
});