export function renderDashboard() {
    const app = document.getElementById("app");

    app.innerHTML = `
<div class="min-h-screen bg-gray-50 p-4 space-y-6">

    <!-- Header -->
    <div class="flex items-center justify-between">
        <div>
            <h1 class="text-2xl font-bold">Dashboard</h1>
            <p class="text-sm text-gray-500">Welcome back 👋</p>
        </div>

        <button class="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center">
            🔔
        </button>
    </div>

    <!-- Balance Card -->
    <div class="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-5 rounded-2xl shadow-lg">
        <div class="flex items-center justify-between">
            <p class="text-sm opacity-80">Total balance</p>
            <span class="text-xs opacity-80">This month</span>
        </div>

        <h2 class="text-3xl font-bold mt-2">$4,735.20</h2>
        <p class="text-sm mt-1 text-green-200">+12.5% vs last month</p>

        <div class="grid grid-cols-2 gap-3 mt-5">
            <div class="bg-white/10 p-3 rounded-xl">
                <p class="text-xs opacity-80">Income</p>
                <p class="font-semibold">$6,240.00</p>
            </div>

            <div class="bg-white/10 p-3 rounded-xl">
                <p class="text-xs opacity-80">Expenses</p>
                <p class="font-semibold">$1,504.80</p>
            </div>
        </div>
    </div>

    <!-- Overview -->
    <div class="bg-white p-4 rounded-2xl shadow">
        <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold">Overview</h3>
            <select class="text-sm bg-gray-100 px-2 py-1 rounded-lg">
                <option>This month</option>
                <option>Last month</option>
            </select>
        </div>

        <!-- Fake chart block -->
        <div class="h-32 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
            Chart goes here
        </div>

        <!-- Categories -->
        <div class="mt-4 space-y-2 text-sm">
            <div class="flex justify-between">
                <span>Food & Dining</span>
                <span>$560</span>
            </div>

            <div class="flex justify-between">
                <span>Transport</span>
                <span>$320</span>
            </div>

            <div class="flex justify-between">
                <span>Shopping</span>
                <span>$280</span>
            </div>
        </div>
    </div>

    <!-- Recent Transactions -->
    <div class="bg-white p-4 rounded-2xl shadow space-y-4">

        <div class="flex items-center justify-between">
            <h3 class="font-semibold">Recent transactions</h3>
            <button class="text-sm text-indigo-500">See all</button>
        </div>

        <!-- Item -->
        <div class="flex items-center justify-between">
            <div>
                <p class="font-medium">Grocery Store</p>
                <p class="text-xs text-gray-500">Food & Dining</p>
            </div>
            <p class="text-red-500 font-semibold">-$58.40</p>
        </div>

        <div class="flex items-center justify-between">
            <div>
                <p class="font-medium">Uber</p>
                <p class="text-xs text-gray-500">Transport</p>
            </div>
            <p class="text-red-500 font-semibold">-$23.50</p>
        </div>

        <div class="flex items-center justify-between">
            <div>
                <p class="font-medium">Salary</p>
                <p class="text-xs text-gray-500">Income</p>
            </div>
            <p class="text-green-500 font-semibold">+$2,400.00</p>
        </div>
    </div>

    <!-- FAB Button -->
    <button class="fixed bottom-20 right-5 w-14 h-14 rounded-full bg-indigo-600 text-white text-2xl shadow-lg">
        +
    </button>

</div>`;
}