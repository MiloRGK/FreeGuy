// Enhanced UI Visualization System - Makes advanced systems visible to users
class UIEnhancements {
    constructor(mapGenerator) {
        this.mapGenerator = mapGenerator;
        this.visualizationPanels = new Map();
        this.activeVisualizations = new Set();
        this.updateInterval = null;
        this.lastUpdate = Date.now();
        
        // Visualization types
        this.visualizationTypes = {
            PERSONALITY_EVOLUTION: 'personality_evolution',
            SOCIAL_NETWORKS: 'social_networks', 
            NARRATIVE_DASHBOARD: 'narrative_dashboard',
            COORDINATION_ACTIVITY: 'coordination_activity',
            TESTING_DASHBOARD: 'testing_dashboard',
            PERFORMANCE_MONITOR: 'performance_monitor',
            CULTURAL_PROGRESS: 'cultural_progress',
            ECONOMIC_NETWORKS: 'economic_networks'
        };
        
        this.initializeUI();
        console.log('[UI] Enhanced UI Visualization System initialized');
    }

    // Initialize enhanced UI components
    initializeUI() {
        this.createVisualizationControls();
        this.setupUpdateInterval();
        this.injectCustomStyles();
    }

    // Create visualization control panel
    createVisualizationControls() {
        const sidebar = document.querySelector('.sidebar');
        if (!sidebar) return;
        
        // Create visualization control section
        const visualizationSection = document.createElement('div');
        visualizationSection.className = 'info-panel';
        visualizationSection.innerHTML = `
            <h3>🎯 Advanced Visualizations</h3>
            <div id="visualizationControls" style="display: grid; grid-template-columns: 1fr 1fr; gap: 5px; font-size: 11px;">
                <button class="viz-btn" onclick="window.uiEnhancements.toggleVisualization('personality_evolution')">Personality</button>
                <button class="viz-btn" onclick="window.uiEnhancements.toggleVisualization('social_networks')">Social</button>
                <button class="viz-btn" onclick="window.uiEnhancements.toggleVisualization('narrative_dashboard')">Stories</button>
                <button class="viz-btn" onclick="window.uiEnhancements.toggleVisualization('coordination_activity')">Coordination</button>
                <button class="viz-btn" onclick="window.uiEnhancements.toggleVisualization('testing_dashboard')">Testing</button>
                <button class="viz-btn" onclick="window.uiEnhancements.toggleVisualization('performance_monitor')">Performance</button>
            </div>
        `;
        
        // Insert after the controls section
        const controlsSection = sidebar.querySelector('.controls');
        if (controlsSection) {
            sidebar.insertBefore(visualizationSection, controlsSection.nextSibling);
        } else {
            sidebar.appendChild(visualizationSection);
        }
        
        // Create visualization panels container
        const visualizationContainer = document.createElement('div');
        visualizationContainer.id = 'visualizationPanels';
        visualizationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 400px;
            max-height: 80vh;
            overflow-y: auto;
            z-index: 1000;
            background: rgba(52, 73, 94, 0.95);
            border-radius: 8px;
            padding: 10px;
            display: none;
            backdrop-filter: blur(5px);
        `;
        document.body.appendChild(visualizationContainer);
    }

    // Toggle visualization panel
    toggleVisualization(type) {
        const container = document.getElementById('visualizationPanels');
        if (!container) return;
        
        if (this.activeVisualizations.has(type)) {
            this.activeVisualizations.delete(type);
            this.removeVisualizationPanel(type);
        } else {
            this.activeVisualizations.add(type);
            this.createVisualizationPanel(type);
        }
        
        // Show/hide container based on active visualizations
        container.style.display = this.activeVisualizations.size > 0 ? 'block' : 'none';
        
        // Update button states
        this.updateVisualizationButtons();
    }

    // Create specific visualization panel
    createVisualizationPanel(type) {
        const container = document.getElementById('visualizationPanels');
        if (!container) return;
        
        const panel = document.createElement('div');
        panel.id = `viz-panel-${type}`;
        panel.className = 'viz-panel';
        panel.style.cssText = `
            background: rgba(44, 62, 80, 0.9);
            border-radius: 6px;
            padding: 12px;
            margin-bottom: 10px;
            border-left: 4px solid #3498db;
        `;
        
        switch (type) {
            case this.visualizationTypes.PERSONALITY_EVOLUTION:
                this.createPersonalityEvolutionPanel(panel);
                break;
            case this.visualizationTypes.SOCIAL_NETWORKS:
                this.createSocialNetworksPanel(panel);
                break;
            case this.visualizationTypes.NARRATIVE_DASHBOARD:
                this.createNarrativeDashboardPanel(panel);
                break;
            case this.visualizationTypes.COORDINATION_ACTIVITY:
                this.createCoordinationActivityPanel(panel);
                break;
            case this.visualizationTypes.TESTING_DASHBOARD:
                this.createTestingDashboardPanel(panel);
                break;
            case this.visualizationTypes.PERFORMANCE_MONITOR:
                this.createPerformanceMonitorPanel(panel);
                break;
        }
        
        container.appendChild(panel);
        this.visualizationPanels.set(type, panel);
    }

    // Create personality evolution visualization
    createPersonalityEvolutionPanel(panel) {
        panel.innerHTML = `
            <h4 style="color: #f39c12; margin: 0 0 10px 0; font-size: 14px;">🧠 Personality Evolution</h4>
            <div id="personalityContent" style="font-size: 11px; line-height: 1.3; color: #ecf0f1;">
                <div>Loading personality data...</div>
            </div>
        `;
        
        this.updatePersonalityEvolutionPanel();
    }

    // Update personality evolution panel
    updatePersonalityEvolutionPanel() {
        const content = document.getElementById('personalityContent');
        if (!content) return;
        
        const npcs = this.mapGenerator.npcs.filter(npc => npc.health > 0 && npc.personalityEvolution);
        if (npcs.length === 0) {
            content.innerHTML = '<div style="color: #95a5a6;">No NPCs with personality data</div>';
            return;
        }
        
        let html = '';
        
        // Show top 3 NPCs with most interesting personality evolution
        const sortedNPCs = npcs
            .sort((a, b) => b.personalityEvolution.evolutionHistory.length - a.personalityEvolution.evolutionHistory.length)
            .slice(0, 3);
        
        sortedNPCs.forEach(npc => {
            const personality = npc.personalityEvolution;
            const archetype = personality.determinePersonalityArchetype();
            const stats = personality.getPersonalityStats();
            const dominantTraits = personality.getDominantTraits();
            
            html += `
                <div style="border-bottom: 1px solid #34495e; padding-bottom: 8px; margin-bottom: 8px;">
                    <div style="font-weight: bold; color: #3498db;">${npc.name}</div>
                    <div style="color: #f39c12;">Archetype: ${archetype.replace('_', ' ')}</div>
                    <div>Evolutions: ${stats.evolutionEvents} | Experiences: ${stats.significantExperiences}</div>
                    <div style="font-size: 10px; color: #bdc3c7;">
                        Top traits: ${dominantTraits.slice(0, 2).map(t => 
                            `${t.trait.split('_')[1]} (${(t.value * 100).toFixed(0)}%)`
                        ).join(', ')}
                    </div>
                </div>
            `;
        });
        
        content.innerHTML = html;
    }

    // Create social networks visualization
    createSocialNetworksPanel(panel) {
        panel.innerHTML = `
            <h4 style="color: #e74c3c; margin: 0 0 10px 0; font-size: 14px;">👥 Social Networks</h4>
            <div id="socialContent" style="font-size: 11px; line-height: 1.3; color: #ecf0f1;">
                <div>Loading social data...</div>
            </div>
        `;
        
        this.updateSocialNetworksPanel();
    }

    // Update social networks panel
    updateSocialNetworksPanel() {
        const content = document.getElementById('socialContent');
        if (!content) return;
        
        const npcs = this.mapGenerator.npcs.filter(npc => npc.health > 0);
        if (npcs.length === 0) {
            content.innerHTML = '<div style="color: #95a5a6;">No active NPCs</div>';
            return;
        }
        
        // Calculate social network statistics
        let totalRelationships = 0;
        let positiveRelationships = 0;
        let negativeRelationships = 0;
        const leaders = [];
        const isolated = [];
        
        npcs.forEach(npc => {
            const relationships = Array.from(npc.socialSystems.detailedRelationships.values());
            totalRelationships += relationships.length;
            
            relationships.forEach(rel => {
                if (rel.trust > 0.6) positiveRelationships++;
                if (rel.trust < 0.3) negativeRelationships++;
            });
            
            if (npc.socialSystems.leadership.followers.length > 0) {
                leaders.push({
                    name: npc.name,
                    followers: npc.socialSystems.leadership.followers.length,
                    reputation: npc.socialSystems.reputation
                });
            }
            
            if (relationships.length === 0) {
                isolated.push(npc.name);
            }
        });
        
        leaders.sort((a, b) => b.followers - a.followers);
        
        let html = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
                <div>
                    <div style="color: #27ae60;">✅ Positive: ${positiveRelationships}</div>
                    <div style="color: #e74c3c;">❌ Negative: ${negativeRelationships}</div>
                </div>
                <div>
                    <div>👑 Leaders: ${leaders.length}</div>
                    <div>🏝️ Isolated: ${isolated.length}</div>
                </div>
            </div>
        `;
        
        if (leaders.length > 0) {
            html += '<div style="border-top: 1px solid #34495e; padding-top: 8px;"><strong>Leadership:</strong><br>';
            leaders.slice(0, 3).forEach(leader => {
                html += `<div style="font-size: 10px;">${leader.name}: ${leader.followers} followers (${(leader.reputation * 100).toFixed(0)}%)</div>`;
            });
            html += '</div>';
        }
        
        if (isolated.length > 0) {
            html += '<div style="border-top: 1px solid #34495e; padding-top: 8px; margin-top: 8px;"><strong>Isolated:</strong><br>';
            html += `<div style="font-size: 10px; color: #95a5a6;">${isolated.slice(0, 3).join(', ')}</div></div>`;
        }
        
        content.innerHTML = html;
    }

    // Create narrative dashboard visualization
    createNarrativeDashboardPanel(panel) {
        panel.innerHTML = `
            <h4 style="color: #9b59b6; margin: 0 0 10px 0; font-size: 14px;">📚 Narrative Dashboard</h4>
            <div id="narrativeContent" style="font-size: 11px; line-height: 1.3; color: #ecf0f1;">
                <div>Loading narrative data...</div>
            </div>
        `;
        
        this.updateNarrativeDashboardPanel();
    }

    // Update narrative dashboard panel
    updateNarrativeDashboardPanel() {
        const content = document.getElementById('narrativeContent');
        if (!content || !this.mapGenerator.narrativeEngine) {
            if (content) content.innerHTML = '<div style="color: #95a5a6;">Narrative engine not available</div>';
            return;
        }
        
        const narrativeEngine = this.mapGenerator.narrativeEngine;
        const summary = narrativeEngine.getNarrativeSummary();
        const activeStories = narrativeEngine.getActiveStories();
        
        let html = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
                <div>
                    <div>📖 Active Stories: ${summary.activeStoryArcs}</div>
                    <div>🏛️ Cultural Narratives: ${summary.culturalNarratives}</div>
                </div>
                <div>
                    <div>🎭 Chroniclers: ${summary.chroniclers}</div>
                    <div>📊 Events: ${summary.significantEvents}</div>
                </div>
            </div>
        `;
        
        if (activeStories.length > 0) {
            html += '<div style="border-top: 1px solid #34495e; padding-top: 8px;"><strong>Active Stories:</strong><br>';
            activeStories.slice(0, 3).forEach(story => {
                const typeIcon = {
                    'romance': '💕',
                    'conflict': '⚔️',
                    'innovation': '💡',
                    'leadership': '👑',
                    'family': '👨‍👩‍👧‍👦',
                    'general': '📜'
                };
                
                html += `
                    <div style="margin-bottom: 6px; padding: 4px; background: rgba(155, 89, 182, 0.2); border-radius: 3px;">
                        <div style="font-weight: bold;">${typeIcon[story.type] || '📜'} ${story.title}</div>
                        <div style="font-size: 10px; color: #bdc3c7;">${story.participants.length} participants: ${story.participants.slice(0, 2).join(', ')}${story.participants.length > 2 ? '...' : ''}</div>
                        <div style="font-size: 10px;">${story.description.substring(0, 80)}...</div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        content.innerHTML = html;
    }

    // Create coordination activity visualization
    createCoordinationActivityPanel(panel) {
        panel.innerHTML = `
            <h4 style="color: #16a085; margin: 0 0 10px 0; font-size: 14px;">🤝 Coordination Activity</h4>
            <div id="coordinationContent" style="font-size: 11px; line-height: 1.3; color: #ecf0f1;">
                <div>Loading coordination data...</div>
            </div>
        `;
        
        this.updateCoordinationActivityPanel();
    }

    // Update coordination activity panel
    updateCoordinationActivityPanel() {
        const content = document.getElementById('coordinationContent');
        if (!content) return;
        
        const coordination = this.mapGenerator.multiAgentCoordination;
        if (!coordination) {
            content.innerHTML = '<div style="color: #95a5a6;">Coordination system not available</div>';
            return;
        }
        
        const stats = coordination.getCoordinationStats();
        
        let html = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
                <div>
                    <div>🔄 Active: ${stats.activeCoordinations}</div>
                    <div>✅ Completed: ${stats.completedCoordinations}</div>
                </div>
                <div>
                    <div>📅 Recent: ${stats.recentCoordinations}</div>
                    <div>👥 Avg Participants: ${stats.averageParticipants.toFixed(1)}</div>
                </div>
            </div>
        `;
        
        if (coordination.coordinationHistory.length > 0) {
            html += '<div style="border-top: 1px solid #34495e; padding-top: 8px;"><strong>Recent Coordinations:</strong><br>';
            const recent = coordination.coordinationHistory.slice(-3);
            recent.forEach(coord => {
                const typeIcon = {
                    'resource_gathering': '🌾',
                    'settlement_planning': '🏘️',
                    'conflict_resolution': '⚖️',
                    'emergency_response': '🚨',
                    'cultural_decision': '🎭'
                };
                
                const duration = Math.round(coord.duration / 1000);
                html += `
                    <div style="margin-bottom: 4px; font-size: 10px;">
                        ${typeIcon[coord.type] || '🤝'} ${coord.type.replace('_', ' ')} (${coord.participants.length}p, ${duration}s)
                    </div>
                `;
            });
            html += '</div>';
        }
        
        content.innerHTML = html;
    }

    // Create testing dashboard visualization
    createTestingDashboardPanel(panel) {
        panel.innerHTML = `
            <h4 style="color: #f39c12; margin: 0 0 10px 0; font-size: 14px;">🧪 Testing Dashboard</h4>
            <div id="testingContent" style="font-size: 11px; line-height: 1.3; color: #ecf0f1;">
                <div>Loading testing data...</div>
            </div>
        `;
        
        this.updateTestingDashboardPanel();
    }

    // Update testing dashboard panel
    updateTestingDashboardPanel() {
        const content = document.getElementById('testingContent');
        if (!content) return;
        
        const testing = this.mapGenerator.testingFramework;
        if (!testing) {
            content.innerHTML = '<div style="color: #95a5a6;">Testing framework not available</div>';
            return;
        }
        
        const dashboard = testing.getTestingDashboard();
        const passRate = dashboard.metrics.totalTests > 0 ? 
            (dashboard.metrics.passedTests / dashboard.metrics.totalTests * 100).toFixed(1) : 0;
        
        let html = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
                <div>
                    <div style="color: #27ae60;">✅ Pass Rate: ${passRate}%</div>
                    <div>🔄 Active: ${dashboard.activeTests}</div>
                </div>
                <div>
                    <div>📊 Total: ${dashboard.metrics.totalTests}</div>
                    <div>⏱️ Avg Time: ${dashboard.metrics.averageTestTime.toFixed(0)}ms</div>
                </div>
            </div>
        `;
        
        // Show category breakdown
        html += '<div style="border-top: 1px solid #34495e; padding-top: 8px;"><strong>Test Categories:</strong><br>';
        Object.entries(dashboard.categoryStats).forEach(([category, stats]) => {
            if (stats.total > 0) {
                const categoryPassRate = (stats.passed / stats.total * 100).toFixed(0);
                const categoryName = category.replace('_', ' ').split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
                html += `
                    <div style="font-size: 10px; margin-bottom: 2px;">
                        ${categoryName}: ${categoryPassRate}% (${stats.total} tests)
                    </div>
                `;
            }
        });
        html += '</div>';
        
        // Show recent test results
        if (dashboard.recentTests.length > 0) {
            html += '<div style="border-top: 1px solid #34495e; padding-top: 8px; margin-top: 8px;"><strong>Recent Tests:</strong><br>';
            dashboard.recentTests.slice(-3).forEach(test => {
                const resultIcon = test.result === 'passed' ? '✅' : test.result === 'failed' ? '❌' : '⏸️';
                html += `
                    <div style="font-size: 10px; margin-bottom: 2px;">
                        ${resultIcon} ${test.category.split('_')[0]} (${(test.score * 100).toFixed(0)}%)
                    </div>
                `;
            });
            html += '</div>';
        }
        
        content.innerHTML = html;
    }

    // Create performance monitor visualization
    createPerformanceMonitorPanel(panel) {
        panel.innerHTML = `
            <h4 style="color: #e67e22; margin: 0 0 10px 0; font-size: 14px;">⚡ Performance Monitor</h4>
            <div id="performanceContent" style="font-size: 11px; line-height: 1.3; color: #ecf0f1;">
                <div>Loading performance data...</div>
            </div>
        `;
        
        this.updatePerformanceMonitorPanel();
    }

    // Update performance monitor panel
    updatePerformanceMonitorPanel() {
        const content = document.getElementById('performanceContent');
        if (!content) return;
        
        let html = '';
        
        // AI Service Performance
        if (window.AdvancedAIService) {
            const aiStats = window.AdvancedAIService.getPerformanceStats();
            html += `
                <div style="margin-bottom: 10px;">
                    <strong>AI Service:</strong><br>
                    <div style="font-size: 10px;">
                        Requests: ${aiStats.totalRequests} | Cache Hit: ${aiStats.cacheHitRate}<br>
                        Avg Response: ${aiStats.averageResponseTime} | Error Rate: ${aiStats.errorRate}
                    </div>
                </div>
            `;
        }
        
        // System Performance
        const npcCount = this.mapGenerator.npcs.length;
        const activeNPCs = this.mapGenerator.npcs.filter(npc => npc.health > 0).length;
        const memoryUsage = performance.memory ? 
            (performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1) + ' MB' : 'N/A';
        
        html += `
            <div style="margin-bottom: 10px;">
                <strong>System:</strong><br>
                <div style="font-size: 10px;">
                    NPCs: ${activeNPCs}/${npcCount} | Memory: ${memoryUsage}<br>
                    Simulation: ${this.mapGenerator.simulationRunning ? '🟢 Running' : '🔴 Paused'}
                </div>
            </div>
        `;
        
        // Frame rate estimation
        const now = Date.now();
        if (this.lastFrameTime) {
            const frameTime = now - this.lastFrameTime;
            const fps = Math.round(1000 / frameTime);
            html += `
                <div style="font-size: 10px; color: ${fps > 30 ? '#27ae60' : fps > 15 ? '#f39c12' : '#e74c3c'};">
                    FPS: ${fps}
                </div>
            `;
        }
        this.lastFrameTime = now;
        
        content.innerHTML = html;
    }

    // Remove visualization panel
    removeVisualizationPanel(type) {
        const panel = this.visualizationPanels.get(type);
        if (panel && panel.parentNode) {
            panel.parentNode.removeChild(panel);
        }
        this.visualizationPanels.delete(type);
    }

    // Update visualization button states
    updateVisualizationButtons() {
        const buttons = document.querySelectorAll('.viz-btn');
        buttons.forEach(button => {
            const onclick = button.getAttribute('onclick');
            if (onclick) {
                const type = onclick.match(/'([^']+)'/)?.[1];
                if (type) {
                    button.style.backgroundColor = this.activeVisualizations.has(type) ? '#27ae60' : '#3498db';
                }
            }
        });
    }

    // Setup update interval for visualizations
    setupUpdateInterval() {
        this.updateInterval = setInterval(() => {
            if (this.activeVisualizations.size > 0) {
                this.updateActiveVisualizations();
            }
        }, 2000); // Update every 2 seconds
    }

    // Update all active visualizations
    updateActiveVisualizations() {
        this.activeVisualizations.forEach(type => {
            switch (type) {
                case this.visualizationTypes.PERSONALITY_EVOLUTION:
                    this.updatePersonalityEvolutionPanel();
                    break;
                case this.visualizationTypes.SOCIAL_NETWORKS:
                    this.updateSocialNetworksPanel();
                    break;
                case this.visualizationTypes.NARRATIVE_DASHBOARD:
                    this.updateNarrativeDashboardPanel();
                    break;
                case this.visualizationTypes.COORDINATION_ACTIVITY:
                    this.updateCoordinationActivityPanel();
                    break;
                case this.visualizationTypes.TESTING_DASHBOARD:
                    this.updateTestingDashboardPanel();
                    break;
                case this.visualizationTypes.PERFORMANCE_MONITOR:
                    this.updatePerformanceMonitorPanel();
                    break;
            }
        });
    }

    // Inject custom styles for visualizations
    injectCustomStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .viz-btn {
                background-color: #3498db !important;
                color: white !important;
                border: none !important;
                padding: 4px 6px !important;
                border-radius: 3px !important;
                cursor: pointer !important;
                font-size: 10px !important;
                transition: background-color 0.2s !important;
            }
            
            .viz-btn:hover {
                background-color: #2980b9 !important;
            }
            
            .viz-panel {
                animation: slideIn 0.3s ease-out;
            }
            
            @keyframes slideIn {
                from { opacity: 0; transform: translateX(20px); }
                to { opacity: 1; transform: translateX(0); }
            }
            
            #visualizationPanels::-webkit-scrollbar {
                width: 6px;
            }
            
            #visualizationPanels::-webkit-scrollbar-track {
                background: rgba(44, 62, 80, 0.5);
                border-radius: 3px;
            }
            
            #visualizationPanels::-webkit-scrollbar-thumb {
                background: rgba(52, 152, 219, 0.7);
                border-radius: 3px;
            }
            
            #visualizationPanels::-webkit-scrollbar-thumb:hover {
                background: rgba(52, 152, 219, 0.9);
            }
        `;
        document.head.appendChild(style);
    }

    // Enhanced NPC info display
    enhanceNPCInfoDisplay() {
        const npcInfoElement = document.getElementById('npcInfo');
        if (!npcInfoElement || !this.mapGenerator.selectedNPC) return;
        
        const npc = this.mapGenerator.selectedNPC;
        let enhancedInfo = npcInfoElement.innerHTML;
        
        // Add personality evolution info
        if (npc.personalityEvolution) {
            const personality = npc.personalityEvolution;
            const archetype = personality.determinePersonalityArchetype();
            const stats = personality.getPersonalityStats();
            
            enhancedInfo += `
                <h5>🧠 Personality Evolution</h5>
                <p style="font-size: 11px;">
                    <strong>Archetype:</strong> ${archetype.replace('_', ' ')}<br>
                    <strong>Evolutions:</strong> ${stats.evolutionEvents}<br>
                    <strong>Experiences:</strong> ${stats.significantExperiences}<br>
                    <strong>Adaptability:</strong> ${(stats.adaptability * 100).toFixed(0)}%
                </p>
            `;
        }
        
        // Add coordination history
        if (this.mapGenerator.multiAgentCoordination) {
            const participations = this.mapGenerator.multiAgentCoordination.coordinationHistory
                .filter(coord => coord.participants.some(p => p.name === npc.name))
                .slice(-3);
            
            if (participations.length > 0) {
                enhancedInfo += `
                    <h5>🤝 Recent Coordinations</h5>
                    <p style="font-size: 11px;">
                        ${participations.map(coord => coord.type.replace('_', ' ')).join(', ')}
                    </p>
                `;
            }
        }
        
        npcInfoElement.innerHTML = enhancedInfo;
    }

    // Add visual effects to the map canvas
    addMapVisualEffects(ctx, mapGenerator) {
        if (!this.activeVisualizations.has('social_networks')) return;
        
        // Draw social connections
        const npcs = mapGenerator.npcs.filter(npc => npc.health > 0);
        
        npcs.forEach(npc1 => {
            npcs.forEach(npc2 => {
                if (npc1 !== npc2) {
                    const relationship = npc1.socialSystems.detailedRelationships.get(npc2.name);
                    if (relationship && relationship.trust > 0.6) {
                        // Draw connection line
                        ctx.save();
                        ctx.strokeStyle = relationship.trust > 0.8 ? '#27ae60' : '#f39c12';
                        ctx.lineWidth = 1;
                        ctx.globalAlpha = 0.3;
                        
                        const x1 = (npc1.x - mapGenerator.offsetX / (mapGenerator.tileSize * mapGenerator.zoom)) * mapGenerator.tileSize * mapGenerator.zoom;
                        const y1 = (npc1.y - mapGenerator.offsetY / (mapGenerator.tileSize * mapGenerator.zoom)) * mapGenerator.tileSize * mapGenerator.zoom;
                        const x2 = (npc2.x - mapGenerator.offsetX / (mapGenerator.tileSize * mapGenerator.zoom)) * mapGenerator.tileSize * mapGenerator.zoom;
                        const y2 = (npc2.y - mapGenerator.offsetY / (mapGenerator.tileSize * mapGenerator.zoom)) * mapGenerator.tileSize * mapGenerator.zoom;
                        
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(x2, y2);
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            });
        });
    }

    // Cleanup resources
    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        // Remove UI elements
        const container = document.getElementById('visualizationPanels');
        if (container && container.parentNode) {
            container.parentNode.removeChild(container);
        }
        
        this.visualizationPanels.clear();
        this.activeVisualizations.clear();
    }
}