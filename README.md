# AI Economic Simulation 🏘️🤖

A living world simulation where AI-powered NPCs develop personalities, pursue ambitions, build businesses, and participate in a complex interconnected economy across different historical eras.

## Features ✨

- **AI-Driven NPCs**: Each NPC has unique personalities, skills, and goals, making decisions using GPT-4o-mini
- **Dynamic Economy**: Real supply/demand markets, business cycles, and emergent economic behavior
- **Era Progression**: Start in Medieval times (1200 AD) and progress through Renaissance, Industrial, Modern, Information, and Contemporary eras
- **Living Towns**: Watch buildings get constructed, businesses open/close, and infrastructure develop
- **Real-time Visualization**: 2D world where you can see NPCs move, work, and interact
- **Complex Systems**: Technology research, governance, social dynamics, and more

## Quick Start 🚀

1. **Install dependencies**:
```bash
npm install
```

2. **Set up AI (Required for intelligent NPCs)**:
   - Copy your OpenAI API key to `.env` file
   - The simulation uses GPT-4o-mini for fast, cost-effective NPC decisions

3. **Start the simulation**:
```bash
npm start
```

4. **Open your browser**:
   - Go to `http://localhost:3001`
   - Select an era (Medieval → Contemporary)
   - Click "Start Simulation" 
   - Click on NPCs and buildings to see their details!

## How It Works 🧠

### AI Decision Making
- NPCs use GPT-4o-mini to make personality-based decisions
- Each NPC has unique traits (ambitious, creative, cautious, etc.)
- AI considers personality, skills, financial status, and goals
- Decisions affect NPC behavior, movement, and economic activity

### Economic Simulation
- Supply/demand markets for era-appropriate resources
- NPCs start businesses, compete, succeed, or fail
- Economic cycles: boom, stable, recession
- Real market prices based on scarcity and demand

### Technology Progression
- **Medieval (1200)**: Agriculture, blacksmithing, basic construction
- **Renaissance (1400)**: Printing press, navigation, banking
- **Industrial (1750)**: Steam power, factories, railways
- **Modern (1900)**: Electricity, automobiles, telecommunications
- **Information (1970)**: Computers, internet, satellites  
- **Contemporary (2000+)**: AI, renewable energy, biotechnology

## What You'll See 👀

- **NPCs moving purposefully** based on AI decisions
- **Console logs** showing NPC thought processes: `"Emily Davis: I need to earn money (chose Work on a farm)"`
- **Dynamic activities**: NPCs working, socializing, learning, planning businesses
- **Economic development**: Businesses forming, market prices fluctuating
- **Emergent stories**: Unexpected interactions and outcomes

## Examples of AI Behavior 🎭

```
Sebastian Walker: This seems practical (chose Help with construction)
Harper Sanchez: I enjoy meeting people (chose Strike up a conversation) 
Jacob Miller: Knowledge is important to me (chose Study at the library)
```

## Architecture 🏗️

- **Frontend**: HTML5 Canvas with real-time Socket.IO updates
- **Backend**: Node.js with Express and SQLite
- **AI**: OpenAI GPT-4o-mini API for NPC decision-making
- **Database**: Persistent world state, NPC memories, and economic history

## Configuration ⚙️

Edit `.env` file:
```env
OPENAI_API_KEY=your_openai_key_here
AI_PROVIDER=openai
AI_MODEL=gpt-4o-mini
```

## Development 🛠️

```bash
# Development mode with auto-restart
npm run dev

# Run tests
npm test
```

## Future Enhancements 🚧

- [ ] More complex AI personalities and relationships
- [ ] Dynamic building construction and urban planning  
- [ ] International trade between multiple towns
- [ ] Political systems and elections
- [ ] Natural disasters and environmental factors
- [ ] Multi-generational NPCs with families

## Contributing 🤝

This is a complex simulation with many interconnected systems. Each NPC is truly autonomous, making decisions that ripple through the entire economy and society!

---

**Made with AI-powered NPCs using GPT-4o-mini** 🤖✨