# Market Fluctuations System - Implementation Summary

## Overview
Added a complete speculative trading system where players can buy items that fluctuate in value over time, creating a gambling/investment mechanic with risk/reward scaling.

## How It Works

### Backend (server.js)

#### Market Inventory Generation
- **Reset Interval**: Every 1 hour (3600000ms)
- **Item Pool**: 3-5 items from each non-event rarity tier
- **Shop Prices**: 0.5x to 1.5x the item's base value (randomized)
- **Persistence**: Items have unique IDs tied to generation timestamp

#### Price Fluctuation Algorithm
When selling, the system calculates current price based on:

1. **Purchase Price Tiers** (Higher investment = higher variance):
   - Under $100: 0.5x to 2x return (conservative)
   - $100-$1K: 0.3x to 3x return
   - $1K-$10K: 0.2x to 5x return
   - $10K-$100K: 0.1x to 8x return
   - $100K-$1M: 0.05x to 12x return
   - $1M-$10M: 0.01x to 20x return
   - Over $10M: 0.005x to 50x return (massive gambles)

2. **Rarity Bonus**: Higher rarity items get +10% per tier bonus to variance
   - Common: 1.0x
   - Uncommon: 1.1x
   - Rare: 1.2x
   - etc.

3. **Dynamic Calculation**: Each sell generates a new random variance within the tier's range

#### Storage Format
Speculative items are stored with a special key format:
```
SPEC|purchasePrice|rarityIndex|itemName
```
Example: `SPEC|1000|3|Chrono Gear`

This allows the server to:
- Distinguish speculative items from regular generated items
- Track original purchase price for profit calculation
- Apply correct rarity bonuses
- Display proper item metadata

### Frontend (index.html)

#### New UI Components
1. **Speculative Tab**: Added third tab in Market modal
   - Shows all available items grouped by rarity
   - Live countdown timer to next market reset
   - Color-coded rarity headers

2. **Vault Display Enhancements**:
   - Speculative items show "SPEC" badge
   - Display current value with profit/loss percentage
   - Green/red color coding for gains/losses
   - Hover tooltips show:
     - Purchase price
     - Current value
     - Profit amount and percentage
     - "Value fluctuates every hour" reminder

#### Timer System
- Real-time countdown displayed on Speculative tab
- Auto-refreshes market data when timer hits zero
- Updates every second for accurate display
- Format: "Xm Ys" (e.g., "54m 23s")

### API Endpoints

#### GET `/api/market`
Enhanced to include:
```json
{
  "items": [...], // Breach items (existing)
  "speculative": [ // NEW
    {
      "id": "celestial_2_1234567890",
      "name": "Nebula Heart",
      "rarity": "celestial",
      "rarityColor": "#5a7bff",
      "rarityIndex": 7,
      "shopPrice": 8750000,
      "baseValue": 10000000
    }
  ],
  "nextReset": 1234567890123 // Timestamp
}
```

#### POST `/api/market/speculative/buy`
- Validates item exists in current inventory
- Checks player has enough money
- Checks vault capacity
- Deducts money and adds item with SPEC| key format
- Returns updated state

#### POST `/api/sell` (Modified)
- Now handles both regular and speculative items
- Detects SPEC| prefix
- Calculates fluctuating sell price for speculative items
- Uses normal price calculation for regular items
- Maintains all existing achievements/stats tracking

## Game Design Impact

### Risk vs Reward Scaling
The system creates natural gambling tiers:
- **Low stakes** ($1-$100): Safe investments, modest returns
- **Medium stakes** ($1K-$100K): Balanced risk/reward
- **High stakes** ($1M+): Can lose 99.5% or gain 50x

### Strategic Decisions
Players must consider:
1. **Timing**: When to buy (start of hour) vs when to sell
2. **Portfolio**: Diversify across price tiers or go all-in?
3. **Rarity targeting**: Higher rarities have better odds
4. **Opportunity cost**: Invest in speculative vs spend on upgrades

### Anti-AFK Design
- Requires active monitoring of market timer
- Need to check prices and decide when to sell
- Market resets mean missing opportunities if AFK
- Can't autoclick - need strategic decisions

## Technical Notes

### Why Random on Sell?
Using `Math.random()` on each sell rather than hourly fixed prices creates:
- Genuine uncertainty (can't game the system)
- Simple implementation (no complex state tracking)
- Exciting moments when selling

### Future Enhancements
Potential additions:
1. Market trends (hourly bias toward up/down)
2. Item scarcity (limited quantities per item)
3. Market history graphs
4. Player-to-player trading of speculative items
5. "Insider trading" - hints about next reset
6. Market crashes/booms (global multipliers)

## Files Modified
1. **server.js**: 
   - Market inventory generation
   - Price calculation logic
   - New buy endpoint
   - Modified sell endpoint
   - Server initialization

2. **index.html**:
   - New Speculative tab UI
   - Timer system
   - Vault rendering for SPEC items
   - Buy/sell handlers
   - Tooltip system updates

## Testing
- Syntax validated (node -c)
- All existing tests pass (32/32)
- Ready for live testing

## Configuration
Current settings (can be tuned):
- `MARKET_RESET_INTERVAL`: 3600000ms (1 hour)
- Items per rarity: 3-5 (randomized)
- Price variance ranges: See price tiers above
- Rarity bonus: 10% per tier level
