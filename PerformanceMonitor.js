// Performance Monitoring Dashboard - Comprehensive system health and performance tracking
class PerformanceMonitor {
    constructor(mapGenerator) {
        this.mapGenerator = mapGenerator;
        this.metrics = new Map();
        this.performanceHistory = [];
        this.alerts = [];
        this.benchmarks = new Map();
        this.lastUpdate = Date.now();
        this.updateInterval = null;
        
        // Performance thresholds
        this.thresholds = {
            frameRate: { warning: 20, critical: 10 },
            memoryUsage: { warning: 200, critical: 500 }, // MB
            aiResponseTime: { warning: 3000, critical: 8000 }, // ms
            npcCount: { warning: 40, critical: 50 },
            systemLatency: { warning: 100, critical: 300 }, // ms
            errorRate: { warning: 0.1, critical: 0.3 } // percentage
        };
        
        // Metric categories
        this.categories = {
            SYSTEM: 'system',
            AI_SERVICE: 'ai_service',
            SIMULATION: 'simulation',
            MEMORY: 'memory',
            NETWORK: 'network',
            USER_INTERFACE: 'user_interface'
        };
        
        this.initializeMonitoring();
        console.log('[PERFORMANCE] Performance Monitor initialized');
    }

    // Initialize performance monitoring
    initializeMonitoring() {
        this.setupBaselineMetrics();
        this.startPerformanceTracking();
        this.initializeBenchmarks();
    }

    // Setup baseline performance metrics
    setupBaselineMetrics() {
        this.metrics.set('system_start_time', Date.now());
        this.metrics.set('frame_count', 0);
        this.metrics.set('last_frame_time', Date.now());
        this.metrics.set('ai_request_count', 0);
        this.metrics.set('total_ai_response_time', 0);
        this.metrics.set('error_count', 0);
        this.metrics.set('warning_count', 0);
    }

    // Start performance tracking interval
    startPerformanceTracking() {
        this.updateInterval = setInterval(() => {
            this.collectPerformanceMetrics();
            this.analyzePerformance();
            this.checkThresholds();
            this.updatePerformanceHistory();
        }, 5000); // Update every 5 seconds
    }

    // Collect comprehensive performance metrics
    collectPerformanceMetrics() {
        const now = Date.now();
        
        // System metrics
        this.collectSystemMetrics();
        
        // AI service metrics
        this.collectAIServiceMetrics();
        
        // Simulation metrics
        this.collectSimulationMetrics();
        
        // Memory metrics
        this.collectMemoryMetrics();
        
        // UI metrics
        this.collectUIMetrics();
        
        this.metrics.set('last_collection_time', now);
    }

    // Collect system-level metrics
    collectSystemMetrics() {
        const now = Date.now();
        
        // Calculate frame rate
        const frameCount = this.metrics.get('frame_count') + 1;
        const lastFrameTime = this.metrics.get('last_frame_time');
        const frameDelta = now - lastFrameTime;
        const currentFPS = frameDelta > 0 ? 1000 / frameDelta : 0;
        
        this.metrics.set('frame_count', frameCount);
        this.metrics.set('last_frame_time', now);
        this.metrics.set('current_fps', Math.round(currentFPS));
        
        // System uptime
        const startTime = this.metrics.get('system_start_time');
        this.metrics.set('system_uptime', now - startTime);
        
        // Browser performance
        if (performance.timing) {
            const timing = performance.timing;
            this.metrics.set('page_load_time', timing.loadEventEnd - timing.navigationStart);
        }
        
        // System latency (rough estimate)
        const latencyStart = performance.now();
        setTimeout(() => {
            const systemLatency = performance.now() - latencyStart;
            this.metrics.set('system_latency', systemLatency);
        }, 0);
    }

    // Collect AI service performance metrics
    collectAIServiceMetrics() {
        if (window.AdvancedAIService) {
            const aiStats = window.AdvancedAIService.getPerformanceStats();
            
            this.metrics.set('ai_total_requests', aiStats.totalRequests);
            this.metrics.set('ai_cache_hit_rate', parseFloat(aiStats.cacheHitRate.replace('%', '')) / 100);
            this.metrics.set('ai_average_response_time', parseInt(aiStats.averageResponseTime));
            this.metrics.set('ai_error_rate', parseFloat(aiStats.errorRate.replace('%', '')) / 100);
            this.metrics.set('ai_cache_size', aiStats.cacheSize);
        }
        
        // Fallback AI service metrics
        if (window.AIService && !window.AdvancedAIService) {
            this.metrics.set('ai_service_type', 'basic');
            this.metrics.set('ai_total_requests', 0);
            this.metrics.set('ai_cache_hit_rate', 0);
        }
    }

    // Collect simulation-specific metrics
    collectSimulationMetrics() {
        const npcs = this.mapGenerator.npcs;
        const activeNPCs = npcs.filter(npc => npc.health > 0);
        
        this.metrics.set('total_npcs', npcs.length);
        this.metrics.set('active_npcs', activeNPCs.length);
        this.metrics.set('simulation_running', this.mapGenerator.simulationRunning);
        this.metrics.set('simulation_speed', this.mapGenerator.simulationSpeed);
        this.metrics.set('current_day', this.mapGenerator.currentDay);
        
        // NPC decision metrics
        const npcsNeedingDecisions = activeNPCs.filter(npc => npc.needsDecision).length;
        const npcsProcessingDecisions = activeNPCs.filter(npc => npc.isProcessingDecision).length;
        
        this.metrics.set('npcs_needing_decisions', npcsNeedingDecisions);
        this.metrics.set('npcs_processing_decisions', npcsProcessingDecisions);
        
        // Advanced system metrics
        if (this.mapGenerator.narrativeEngine) {
            const narrativeStats = this.mapGenerator.narrativeEngine.getNarrativeSummary();
            this.metrics.set('active_story_arcs', narrativeStats.activeStoryArcs);
            this.metrics.set('cultural_narratives', narrativeStats.culturalNarratives);
            this.metrics.set('significant_events', narrativeStats.significantEvents);
        }
        
        if (this.mapGenerator.multiAgentCoordination) {
            const coordStats = this.mapGenerator.multiAgentCoordination.getCoordinationStats();
            this.metrics.set('active_coordinations', coordStats.activeCoordinations);
            this.metrics.set('completed_coordinations', coordStats.completedCoordinations);
        }
        
        if (this.mapGenerator.testingFramework) {
            const testingStats = this.mapGenerator.testingFramework.getTestingDashboard();
            this.metrics.set('test_pass_rate', testingStats.metrics.totalTests > 0 ? 
                testingStats.metrics.passedTests / testingStats.metrics.totalTests : 0);
            this.metrics.set('active_tests', testingStats.activeTests);
        }
    }

    // Collect memory usage metrics
    collectMemoryMetrics() {
        if (performance.memory) {
            const memory = performance.memory;
            
            this.metrics.set('memory_used', Math.round(memory.usedJSHeapSize / (1024 * 1024))); // MB
            this.metrics.set('memory_total', Math.round(memory.totalJSHeapSize / (1024 * 1024))); // MB
            this.metrics.set('memory_limit', Math.round(memory.jsHeapSizeLimit / (1024 * 1024))); // MB
            this.metrics.set('memory_usage_percent', (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100);
        }
        
        // Estimate object counts
        this.metrics.set('npc_objects', this.mapGenerator.npcs.length);
        this.metrics.set('resource_objects', this.mapGenerator.resources.length);
        this.metrics.set('building_objects', this.mapGenerator.buildings ? this.mapGenerator.buildings.length : 0);
        
        // Estimate memory by object type
        const estimatedNPCMemory = this.mapGenerator.npcs.length * 0.05; // ~50KB per NPC
        const estimatedResourceMemory = this.mapGenerator.resources.length * 0.001; // ~1KB per resource
        this.metrics.set('estimated_npc_memory', estimatedNPCMemory);
        this.metrics.set('estimated_resource_memory', estimatedResourceMemory);
    }

    // Collect UI performance metrics
    collectUIMetrics() {
        // Measure rendering performance
        const renderStart = performance.now();
        
        // Simulate UI update cost
        const elementCount = document.querySelectorAll('*').length;
        this.metrics.set('dom_element_count', elementCount);
        
        // Check for UI responsiveness
        const uiLatencyStart = performance.now();
        setTimeout(() => {
            const uiLatency = performance.now() - uiLatencyStart;
            this.metrics.set('ui_latency', uiLatency);
        }, 0);
        
        // Canvas performance if available
        if (this.mapGenerator.canvas) {
            this.metrics.set('canvas_width', this.mapGenerator.canvas.width);
            this.metrics.set('canvas_height', this.mapGenerator.canvas.height);
            this.metrics.set('canvas_zoom', this.mapGenerator.zoom);
        }
    }

    // Analyze performance trends and patterns
    analyzePerformance() {
        // Calculate moving averages
        this.calculateMovingAverages();
        
        // Detect performance degradation
        this.detectPerformanceDegradation();
        
        // Analyze system bottlenecks
        this.analyzeBottlenecks();
        
        // Calculate performance scores
        this.calculatePerformanceScores();
    }

    // Calculate moving averages for key metrics
    calculateMovingAverages() {
        const avgWindow = 10; // Last 10 measurements
        const metricsToAverage = ['current_fps', 'memory_used', 'ai_average_response_time', 'system_latency'];
        
        metricsToAverage.forEach(metric => {
            const history = this.performanceHistory.slice(-avgWindow);
            if (history.length > 0) {
                const values = history.map(entry => entry.metrics.get(metric)).filter(v => v !== undefined);
                if (values.length > 0) {
                    const average = values.reduce((sum, val) => sum + val, 0) / values.length;
                    this.metrics.set(`${metric}_avg`, Math.round(average * 100) / 100);
                }
            }
        });
    }

    // Detect performance degradation patterns
    detectPerformanceDegradation() {
        const recentHistory = this.performanceHistory.slice(-20);
        if (recentHistory.length < 10) return;
        
        // Check for declining FPS
        const fpsValues = recentHistory.map(entry => entry.metrics.get('current_fps')).filter(v => v !== undefined);
        if (fpsValues.length >= 5) {
            const recentFPS = fpsValues.slice(-5).reduce((sum, val) => sum + val, 0) / 5;
            const olderFPS = fpsValues.slice(-10, -5).reduce((sum, val) => sum + val, 0) / 5;
            
            if (recentFPS < olderFPS * 0.8) { // 20% decline
                this.addAlert('performance_degradation', 'Frame rate declining', 'warning');
            }
        }
        
        // Check for increasing memory usage
        const memoryValues = recentHistory.map(entry => entry.metrics.get('memory_used')).filter(v => v !== undefined);
        if (memoryValues.length >= 5) {
            const recentMemory = memoryValues.slice(-5).reduce((sum, val) => sum + val, 0) / 5;
            const olderMemory = memoryValues.slice(-10, -5).reduce((sum, val) => sum + val, 0) / 5;
            
            if (recentMemory > olderMemory * 1.2) { // 20% increase
                this.addAlert('memory_leak', 'Memory usage increasing steadily', 'warning');
            }
        }
    }

    // Analyze system bottlenecks
    analyzeBottlenecks() {
        const bottlenecks = [];
        
        // AI bottleneck
        const aiResponseTime = this.metrics.get('ai_average_response_time');
        if (aiResponseTime > this.thresholds.aiResponseTime.warning) {
            bottlenecks.push({
                type: 'ai_performance',
                severity: aiResponseTime > this.thresholds.aiResponseTime.critical ? 'critical' : 'warning',
                metric: aiResponseTime,
                suggestion: 'Consider reducing AI complexity or increasing cache time'
            });
        }
        
        // Memory bottleneck
        const memoryUsed = this.metrics.get('memory_used');
        if (memoryUsed > this.thresholds.memoryUsage.warning) {
            bottlenecks.push({
                type: 'memory_usage',
                severity: memoryUsed > this.thresholds.memoryUsage.critical ? 'critical' : 'warning',
                metric: memoryUsed,
                suggestion: 'Consider reducing NPC count or implementing memory cleanup'
            });
        }
        
        // NPC count bottleneck
        const npcCount = this.metrics.get('active_npcs');
        if (npcCount > this.thresholds.npcCount.warning) {
            bottlenecks.push({
                type: 'npc_count',
                severity: npcCount > this.thresholds.npcCount.critical ? 'critical' : 'warning',
                metric: npcCount,
                suggestion: 'Consider applying performance preset or reducing simulation complexity'
            });
        }
        
        this.metrics.set('current_bottlenecks', bottlenecks);
    }

    // Calculate overall performance scores
    calculatePerformanceScores() {
        const scores = {};
        
        // FPS score (0-100)
        const fps = this.metrics.get('current_fps') || 0;
        scores.fps = Math.min(100, (fps / 60) * 100);
        
        // Memory score (0-100, inverted - lower usage is better)
        const memoryPercent = this.metrics.get('memory_usage_percent') || 0;
        scores.memory = Math.max(0, 100 - memoryPercent);
        
        // AI performance score
        const aiResponseTime = this.metrics.get('ai_average_response_time') || 0;
        scores.ai = aiResponseTime > 0 ? Math.max(0, 100 - (aiResponseTime / 50)) : 100;
        
        // System responsiveness score
        const systemLatency = this.metrics.get('system_latency') || 0;
        scores.responsiveness = Math.max(0, 100 - systemLatency);
        
        // Overall performance score
        const overallScore = (scores.fps * 0.3 + scores.memory * 0.25 + scores.ai * 0.25 + scores.responsiveness * 0.2);
        scores.overall = Math.round(overallScore);
        
        this.metrics.set('performance_scores', scores);
    }

    // Check performance thresholds and generate alerts
    checkThresholds() {
        this.checkMetricThreshold('current_fps', 'frameRate', 'Frame rate', 'FPS', true);
        this.checkMetricThreshold('memory_used', 'memoryUsage', 'Memory usage', 'MB', false);
        this.checkMetricThreshold('ai_average_response_time', 'aiResponseTime', 'AI response time', 'ms', false);
        this.checkMetricThreshold('active_npcs', 'npcCount', 'NPC count', 'NPCs', false);
        this.checkMetricThreshold('system_latency', 'systemLatency', 'System latency', 'ms', false);
        
        const aiErrorRate = this.metrics.get('ai_error_rate') || 0;
        this.checkMetricThreshold('ai_error_rate', 'errorRate', 'AI error rate', '%', false, aiErrorRate * 100);
    }

    // Check individual metric against thresholds
    checkMetricThreshold(metricKey, thresholdKey, name, unit, higherIsBetter, displayValue = null) {
        const value = this.metrics.get(metricKey);
        if (value === undefined) return;
        
        const threshold = this.thresholds[thresholdKey];
        if (!threshold) return;
        
        const actualValue = displayValue !== null ? displayValue : value;
        
        let alertLevel = null;
        if (higherIsBetter) {
            if (value < threshold.critical) alertLevel = 'critical';
            else if (value < threshold.warning) alertLevel = 'warning';
        } else {
            if (value > threshold.critical) alertLevel = 'critical';
            else if (value > threshold.warning) alertLevel = 'warning';
        }
        
        if (alertLevel) {
            this.addAlert(
                `${thresholdKey}_threshold`,
                `${name} ${higherIsBetter ? 'below' : 'above'} ${alertLevel} threshold: ${actualValue}${unit}`,
                alertLevel
            );
        }
    }

    // Add performance alert
    addAlert(type, message, severity) {
        const existingAlert = this.alerts.find(alert => 
            alert.type === type && alert.severity === severity && 
            Date.now() - alert.timestamp < 300000 // Don't duplicate alerts within 5 minutes
        );
        
        if (!existingAlert) {
            const alert = {
                type: type,
                message: message,
                severity: severity,
                timestamp: Date.now()
            };
            
            this.alerts.push(alert);
            console.log(`[PERFORMANCE] ${severity.toUpperCase()}: ${message}`);
            
            // Auto-apply optimizations for critical alerts
            if (severity === 'critical') {
                this.autoOptimize(type);
            }
        }
    }

    // Auto-apply performance optimizations for critical issues
    autoOptimize(alertType) {
        console.log(`[PERFORMANCE] Auto-optimizing for: ${alertType}`);
        
        switch (alertType) {
            case 'memoryUsage_threshold':
                // Apply low performance preset
                Config.applyPerformancePreset('low');
                break;
                
            case 'frameRate_threshold':
                // Reduce simulation speed
                this.mapGenerator.changeSpeed(Math.min(4000, this.mapGenerator.simulationSpeed * 1.5));
                break;
                
            case 'npcCount_threshold':
                // Apply NPC count limits from config
                Config.set('SIMULATION.MAX_NPCS', Math.max(10, this.metrics.get('active_npcs') - 10));
                break;
                
            case 'aiResponseTime_threshold':
                // Increase AI cache duration
                if (window.AdvancedAIService) {
                    window.AdvancedAIService.cacheExpiry = Math.min(900000, window.AdvancedAIService.cacheExpiry * 1.5);
                }
                break;
        }
    }

    // Update performance history
    updatePerformanceHistory() {
        const historyEntry = {
            timestamp: Date.now(),
            metrics: new Map(this.metrics),
            alerts: [...this.alerts.filter(alert => Date.now() - alert.timestamp < 60000)] // Last minute of alerts
        };
        
        this.performanceHistory.push(historyEntry);
        
        // Limit history size
        if (this.performanceHistory.length > 200) {
            this.performanceHistory = this.performanceHistory.slice(-200);
        }
        
        // Clean up old alerts
        this.alerts = this.alerts.filter(alert => Date.now() - alert.timestamp < 1800000); // Keep alerts for 30 minutes
    }

    // Initialize performance benchmarks
    initializeBenchmarks() {
        this.benchmarks.set('startup_time', Date.now());
        this.benchmarks.set('first_frame_time', null);
        this.benchmarks.set('first_ai_response_time', null);
        this.benchmarks.set('peak_memory_usage', 0);
        this.benchmarks.set('peak_npc_count', 0);
    }

    // Update benchmarks
    updateBenchmarks() {
        if (!this.benchmarks.get('first_frame_time') && this.metrics.get('frame_count') > 0) {
            this.benchmarks.set('first_frame_time', Date.now() - this.benchmarks.get('startup_time'));
        }
        
        if (!this.benchmarks.get('first_ai_response_time') && this.metrics.get('ai_total_requests') > 0) {
            this.benchmarks.set('first_ai_response_time', Date.now() - this.benchmarks.get('startup_time'));
        }
        
        const memoryUsed = this.metrics.get('memory_used') || 0;
        if (memoryUsed > this.benchmarks.get('peak_memory_usage')) {
            this.benchmarks.set('peak_memory_usage', memoryUsed);
        }
        
        const npcCount = this.metrics.get('active_npcs') || 0;
        if (npcCount > this.benchmarks.get('peak_npc_count')) {
            this.benchmarks.set('peak_npc_count', npcCount);
        }
    }

    // Get performance dashboard data
    getPerformanceDashboard() {
        this.updateBenchmarks();
        
        return {
            currentMetrics: Object.fromEntries(this.metrics),
            performanceScores: this.metrics.get('performance_scores') || {},
            currentBottlenecks: this.metrics.get('current_bottlenecks') || [],
            recentAlerts: this.alerts.filter(alert => Date.now() - alert.timestamp < 300000), // Last 5 minutes
            benchmarks: Object.fromEntries(this.benchmarks),
            thresholds: this.thresholds,
            systemHealth: this.calculateSystemHealth(),
            recommendations: this.generateRecommendations()
        };
    }

    // Calculate overall system health (0-100)
    calculateSystemHealth() {
        const scores = this.metrics.get('performance_scores') || {};
        const criticalAlerts = this.alerts.filter(alert => 
            alert.severity === 'critical' && 
            Date.now() - alert.timestamp < 300000
        ).length;
        
        const overallScore = scores.overall || 50;
        const alertPenalty = criticalAlerts * 20;
        
        return Math.max(0, Math.min(100, overallScore - alertPenalty));
    }

    // Generate performance recommendations
    generateRecommendations() {
        const recommendations = [];
        const scores = this.metrics.get('performance_scores') || {};
        
        if (scores.fps < 50) {
            recommendations.push({
                type: 'fps_optimization',
                priority: 'high',
                message: 'Consider reducing simulation speed or applying low performance preset',
                action: 'Config.applyPerformancePreset("low")'
            });
        }
        
        if (scores.memory < 70) {
            recommendations.push({
                type: 'memory_optimization',
                priority: 'medium',
                message: 'Memory usage is high. Consider reducing NPC count or enabling memory cleanup',
                action: 'reduceNPCCount()'
            });
        }
        
        if (scores.ai < 60) {
            recommendations.push({
                type: 'ai_optimization',
                priority: 'medium',
                message: 'AI performance is slow. Consider increasing cache duration or reducing AI complexity',
                action: 'optimizeAIService()'
            });
        }
        
        const npcCount = this.metrics.get('active_npcs') || 0;
        if (npcCount > 30) {
            recommendations.push({
                type: 'simulation_scaling',
                priority: 'low',
                message: 'Large simulation detected. Monitor performance closely',
                action: 'monitorPerformance()'
            });
        }
        
        return recommendations;
    }

    // Export performance data
    exportPerformanceData() {
        return {
            timestamp: Date.now(),
            metrics: Object.fromEntries(this.metrics),
            history: this.performanceHistory.slice(-50), // Last 50 entries
            alerts: this.alerts,
            benchmarks: Object.fromEntries(this.benchmarks),
            systemInfo: {
                userAgent: navigator.userAgent,
                platform: navigator.platform,
                memory: performance.memory ? {
                    limit: performance.memory.jsHeapSizeLimit,
                    total: performance.memory.totalJSHeapSize,
                    used: performance.memory.usedJSHeapSize
                } : null
            }
        };
    }

    // Manual performance test
    async runPerformanceTest() {
        console.log('[PERFORMANCE] Running manual performance test...');
        
        const testStart = performance.now();
        const results = {};
        
        // Test AI service performance
        if (window.AdvancedAIService || window.AIService) {
            const aiTestStart = performance.now();
            try {
                const aiService = window.AdvancedAIService || window.AIService;
                await aiService.makeRequest([{
                    role: 'user',
                    content: 'Test message for performance measurement'
                }], 0.5, 50);
                results.aiResponseTime = performance.now() - aiTestStart;
            } catch (error) {
                results.aiError = error.message;
            }
        }
        
        // Test simulation performance
        const simTestStart = performance.now();
        this.mapGenerator.updateAI();
        results.simulationUpdateTime = performance.now() - simTestStart;
        
        // Test rendering performance
        const renderTestStart = performance.now();
        this.mapGenerator.render();
        results.renderTime = performance.now() - renderTestStart;
        
        results.totalTestTime = performance.now() - testStart;
        
        console.log('[PERFORMANCE] Performance test completed:', results);
        return results;
    }

    // Cleanup and destroy
    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        this.metrics.clear();
        this.performanceHistory = [];
        this.alerts = [];
        this.benchmarks.clear();
    }
}