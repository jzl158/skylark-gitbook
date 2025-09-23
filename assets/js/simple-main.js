// Simple Skylark Gitbook Navigation

class SimpleSkylarkGitbook {
    constructor() {
        this.currentSection = 'welcome';
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupSearch();
        
        // Add all remaining sections content directly
        this.addRemainingContent();
    }

    addRemainingContent() {
        const contentWrapper = document.querySelector('.content-wrapper');
        
        // Add all the remaining sections as HTML
        const remainingSectionsHTML = `
        <!-- Referral Program Section -->
        <section id="referral-program" class="content-section">
            <h1>Referral Program</h1>
            
            <div class="traction-section">
                <h2>Current Traction - Ready to Scale</h2>
                <div class="traction-grid">
                    <div class="traction-stat">
                        <div class="stat-number">750+</div>
                        <div class="stat-label">Sign-ups</div>
                        <p>Strong early adoption</p>
                    </div>
                    
                    <div class="traction-stat">
                        <div class="stat-number">100+</div>
                        <div class="stat-label">Activations</div>
                        <p>Proven demand with real-world implementation</p>
                    </div>
                    
                    <div class="traction-stat">
                        <div class="stat-number">20+</div>
                        <div class="stat-label">Communities</div>
                        <p>Diverse ecosystem participation</p>
                    </div>
                </div>
                
                <div class="validation-message">
                    <p><strong>Validation:</strong> 750 early adopters validating a scalable crypto platform for the next million, with 100+ activations proving real-world demand.</p>
                </div>
                
                <div class="partners-section">
                    <h3>Community Partners Include:</h3>
                    <div class="partners-grid">
                        <span class="partner-tag">SwC Georgia</span>
                        <span class="partner-tag">SUI Atlanta</span>
                        <span class="partner-tag">Blockscout</span>
                        <span class="partner-tag">Atlanta Blockchain Center</span>
                        <span class="partner-tag">Other local ecosystems</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Why Choose Skylark Section -->
        <section id="why-choose-skylark" class="content-section">
            <h1>Why Choose Skylark</h1>
            
            <div class="economic-impact">
                <h2>Economic & Job Creation Impact</h2>
                <div class="impact-card">
                    <h3>Multiple Revenue Streams for Participants:</h3>
                    <div class="revenue-streams-grid">
                        <div class="stream-item">
                            <div class="stream-icon">💰</div>
                            <h4>Rewards for User-Owned Data</h4>
                            <p>Members monetize their insights and participation</p>
                        </div>
                        
                        <div class="stream-item">
                            <div class="stream-icon">🔬</div>
                            <h4>Data Contributors</h4>
                            <p>Paid through consortium models, fueling research and brand innovation</p>
                        </div>
                        
                        <div class="stream-item">
                            <div class="stream-icon">📖</div>
                            <h4>Community Storytellers</h4>
                            <p>Creators and participants earn tokens generating content and narratives</p>
                        </div>
                        
                        <div class="stream-item">
                            <div class="stream-icon">🏪</div>
                            <h4>Local Activation Impact</h4>
                            <p>IRL events drive foot traffic and sponsor ROI, boosting small business ecosystems</p>
                        </div>
                    </div>
                    
                    <div class="city-impact">
                        <h3>City-Level Impact:</h3>
                        <p>When municipalities grant funding to businesses using Skylark, it multiplies local economic effects: dollars circulate through rewards to residents, jobs are created for community managers, creators, and developers, and cities see stronger innovation ecosystems.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Key Differentiation Section -->
        <section id="key-differentiation" class="content-section">
            <h1>Key Differentiation</h1>
            
            <div class="differentiation-intro">
                <h2>The Achilles Heel of Existing Quest Platforms</h2>
                <div class="intro-card">
                    <p class="intro-description">
                        Most Web3 quest/marketing platforms optimize for short-term hype cycles rather than sustainable value creation. 
                        Here's why the current approach falls short and how Skylark is pioneering a fundamentally different model.
                    </p>
                </div>
            </div>

            <div class="problems-section">
                <h2>Critical Weaknesses in Current Platforms</h2>
                <div class="problems-grid">
                    <div class="problem-card-diff">
                        <div class="problem-icon-diff">🎭</div>
                        <h3>Hype vs. Sustained Utility</h3>
                        <p>Platforms optimize for short-term attention spikes rather than sustainable usage. Projects with real utility don't benefit from burst-style engagement.</p>
                    </div>

                    <div class="problem-card-diff">
                        <div class="problem-icon-diff">👤</div>
                        <h3>Low-Quality Users (Airdrop Hunters)</h3>
                        <p>Most participants are mercenary users hunting for rewards, not genuine community members who disappear after campaigns end.</p>
                    </div>

                    <div class="problem-card-diff">
                        <div class="problem-icon-diff">🔗</div>
                        <h3>Platform Dependency</h3>
                        <p>Companies become dependent on aggregator algorithms and pay-to-play dynamics, undermining decentralization ethos.</p>
                    </div>

                    <div class="problem-card-diff">
                        <div class="problem-icon-diff">📊</div>
                        <h3>Shallow Engagement</h3>
                        <p>Most quests are low-friction actions (retweets, follows) that don't map to meaningful product adoption or retention.</p>
                    </div>

                    <div class="problem-card-diff">
                        <div class="problem-icon-diff">📈</div>
                        <h3>Weak ROI Measurement</h3>
                        <p>Platforms measure completions and signups but rarely show correlation with revenue, product KPIs, or network effects.</p>
                    </div>

                    <div class="problem-card-diff">
                        <div class="problem-icon-diff">⚖️</div>
                        <h3>Misaligned Incentives</h3>
                        <p>Platforms monetize visibility, not proven user acquisition, creating noise rather than meaningful signal.</p>
                    </div>
                </div>
            </div>

            <div class="nextgen-approach">
                <h2>Skylark's Next-Generation Approach</h2>
                
                <div class="approach-hero">
                    <h3>Beyond Quest Boards: Building Participation Engines</h3>
                    <p>We're not just another quest aggregator. Skylark powers in-app progression systems while aggregating engagement data into a trusted, reputation-bearing discovery layer.</p>
                </div>

                <div class="approach-features">
                    <div class="approach-grid">
                        <div class="approach-card">
                            <div class="approach-icon">🔗</div>
                            <h4>Utility-Linked Engagement</h4>
                            <p>Rewards tied directly to onchain actions and product KPIs — minting, staking, testing features. Product adoption becomes the quest.</p>
                        </div>

                        <div class="approach-card">
                            <div class="approach-icon">🔄</div>
                            <h4>Lifecycle Engagement</h4>
                            <p>Multi-stage progression from onboarding → power user → advocate. Rewards escalate as users go deeper into your ecosystem.</p>
                        </div>

                        <div class="approach-card">
                            <div class="approach-icon">📊</div>
                            <h4>Embedded Analytics & ROI Proof</h4>
                            <p>Track business impact metrics: retention rates, conversion to paying users, staking participation, and 30-day activity.</p>
                        </div>

                        <div class="approach-card">
                            <div class="approach-icon">🏆</div>
                            <h4>Interoperable Reputation</h4>
                            <p>Onchain engagement graph proving consistent contribution across ecosystems, filtering mercenaries from valuable users.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="irl-differentiation">
                <h2>IRL & Educational Quest Innovation</h2>
                
                <div class="irl-hero">
                    <h3>Meeting Web2-First Builders Where They Are</h3>
                    <p>Our builder cohort represents Web2 platforms experimenting with crypto incentives, serving audiences that are Web2-first. They need a different approach.</p>
                </div>

                <div class="irl-benefits">
                    <h4>Why IRL + Education Works</h4>
                    <div class="irl-grid">
                        <div class="irl-benefit">
                            <div class="irl-icon">🎯</div>
                            <h5>Lower Friction</h5>
                            <p>Users don't wrestle with wallets or seed phrases. Educational/IRL quests abstract complexity while delivering value.</p>
                        </div>

                        <div class="irl-benefit">
                            <div class="irl-icon">🧠</div>
                            <h5>Behavior-First, Crypto-Second</h5>
                            <p>Focus on meaningful actions (attending events, completing tasks, scanning QR codes) with blockchain magic happening in the background.</p>
                        </div>

                        <div class="irl-benefit">
                            <div class="irl-icon">🌉</div>
                            <h5>Cultural Bridging</h5>
                            <p>IRL activations demonstrate participation value without Web3 jargon. Feels natural, like an evolved loyalty program.</p>
                        </div>
                    </div>
                </div>

                <div class="progression-model">
                    <h4>Three-Phase Progression Model</h4>
                    <div class="progression-timeline">
                        <div class="progression-phase">
                            <div class="phase-number">1</div>
                            <div class="phase-content">
                                <h5>IRL & Education Campaigns</h5>
                                <p>Expose users to value without blockchain friction. Campus quests, booth visits, educational tracks with simple rewards.</p>
                            </div>
                        </div>

                        <div class="progression-arrow">→</div>

                        <div class="progression-phase">
                            <div class="phase-number">2</div>
                            <div class="phase-content">
                                <h5>Guided Onchain Quests</h5>
                                <p>Show simple onchain actions are safe and valuable. First onchain receipts, background NFT minting, gentle wallet education.</p>
                            </div>
                        </div>

                        <div class="progression-arrow">→</div>

                        <div class="progression-phase">
                            <div class="phase-number">3</div>
                            <div class="phase-content">
                                <h5>Embedded Milestone Engine</h5>
                                <p>Builders adopt Skylark as their progression engine. Platform milestones automatically verified and rewarded onchain.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="value-proposition-diff">
                <h2>What This Gains Companies</h2>
                
                <div class="gains-grid">
                    <div class="gain-card">
                        <div class="gain-icon">👥</div>
                        <h4>Real Community</h4>
                        <p>Turn casual participants into long-term advocates through meaningful progression, not mercenary reward-hunters.</p>
                    </div>

                    <div class="gain-card">
                        <div class="gain-icon">🤝</div>
                        <h4>Strategic Partners</h4>
                        <p>Demonstrate measurable traction and user journeys that attract high-quality collaborations and integrations.</p>
                    </div>

                    <div class="gain-card">
                        <div class="gain-icon">💼</div>
                        <h4>Investor Confidence</h4>
                        <p>Show real user engagement metrics and retention data, not just marketing impressions and vanity numbers.</p>
                    </div>

                    <div class="gain-card">
                        <div class="gain-icon">🏢</div>
                        <h4>Employee Alignment</h4>
                        <p>Build internal culture by engaging your own teams in meaningful quests that align with company values.</p>
                    </div>

                    <div class="gain-card">
                        <div class="gain-icon">🎯</div>
                        <h4>Quality Users</h4>
                        <p>Attract users who want to experience your solution, not just extract rewards. Higher lifetime value and retention.</p>
                    </div>

                    <div class="gain-card">
                        <div class="gain-icon">📈</div>
                        <h4>Measurable ROI</h4>
                        <p>Track clear correlation between engagement activities and business KPIs like revenue, usage, and growth metrics.</p>
                    </div>
                </div>
            </div>

            <div class="cta-invitation">
                <h2>Building Real Communities, Not Just Campaigns</h2>
                
                <div class="invitation-card">
                    <div class="invitation-content">
                        <p class="invitation-text">
                            We're inviting companies to join us in shaping a new narrative: <strong>IRL + Educational Quests</strong> that bridge Web2 audiences into onchain value.
                        </p>
                        
                        <p class="invitation-vision">
                            Imagine your product milestones being celebrated through IRL activations, with onchain rewards quietly tracking engagement in the background. No friction. No jargon. Just meaningful progression.
                        </p>
                        
                        <div class="invitation-cta">
                            <h4>Ready to Build This Narrative Together?</h4>
                            <p>If you're a founder, community lead, or builder ready to create real experiences that bridge Web2 → Web3, let's talk.</p>
                            <div class="cta-buttons">
                                <a href="#getting-started" class="cta-button">Get Started</a>
                                <a href="#contact" class="cta-button secondary">Contact Us</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Overview Section -->
        <section id="overview" class="content-section">
            <h1>Overview</h1>
            
            <div class="customer-segments">
                <h2>Customer Segments - Skylark Serves:</h2>
                
                <div class="segments-grid">
                    <div class="segment-card">
                        <div class="segment-icon">🏘️</div>
                        <h3>Communities</h3>
                        <div class="segment-details">
                            <div class="segment-tools">
                                <strong>Tools:</strong> SaaS Tools, Data Insights
                            </div>
                            <div class="segment-focus">
                                <strong>Focus:</strong> Community building and management
                            </div>
                        </div>
                    </div>
                    
                    <div class="segment-card">
                        <div class="segment-icon">👨‍🏫</div>
                        <h3>Creators/Educators</h3>
                        <div class="segment-details">
                            <div class="segment-tools">
                                <strong>Benefits:</strong> Revenue Share, Governance Roles
                            </div>
                            <div class="segment-focus">
                                <strong>Focus:</strong> Content creation and education
                            </div>
                        </div>
                    </div>
                    
                    <div class="segment-card">
                        <div class="segment-icon">🤝</div>
                        <h3>Sponsors</h3>
                        <div class="segment-details">
                            <div class="segment-tools">
                                <strong>Offerings:</strong> Branded Activations, Data Insights
                            </div>
                            <div class="segment-focus">
                                <strong>Focus:</strong> Brand engagement and marketing
                            </div>
                        </div>
                    </div>
                    
                    <div class="segment-card">
                        <div class="segment-icon">👥</div>
                        <h3>Participants</h3>
                        <div class="segment-details">
                            <div class="segment-tools">
                                <strong>Rewards:</strong> Reward Tiers, Ambassadorship, Mentorship
                            </div>
                            <div class="segment-focus">
                                <strong>Focus:</strong> Community engagement and earning
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Why Start a Community Section -->
        <section id="why-start-community" class="content-section">
            <h1>Why Start a Community on Skylark</h1>
            
            <div class="data-consortiums">
                <h2>Data Consortiums</h2>
                <div class="consortiums-card">
                    <h3>Fostering a community-centric data ecosystem</h3>
                    <p class="consortiums-intro">
                        Skylark can help communities self-organize, fund, and govern local education and community initiatives, 
                        reducing reliance on gated capital raising and compensation models while promoting educational equity and innovation.
                    </p>
                    
                    <div class="key-benefits">
                        <h4>Three Key Benefits:</h4>
                        <div class="benefits-list">
                            <div class="benefit-item-data">
                                <div class="benefit-number">1</div>
                                <div class="benefit-content">
                                    <h5>Self-Fund via IP/Insight Licensing</h5>
                                    <p>Generate revenue through valuable data and intellectual property</p>
                                </div>
                            </div>
                            
                            <div class="benefit-item-data">
                                <div class="benefit-number">2</div>
                                <div class="benefit-content">
                                    <h5>Activate Community Education</h5>
                                    <p>Enable local educational initiatives and knowledge sharing</p>
                                </div>
                            </div>
                            
                            <div class="benefit-item-data">
                                <div class="benefit-number">3</div>
                                <div class="benefit-content">
                                    <h5>Incentivizes and Decisions driven by data</h5>
                                    <p>Evidence-based community development and strategic planning</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Step by Step Section -->
        <section id="step-by-step" class="content-section">
            <h1>Step by Step</h1>
            
            <div class="getting-started-process">
                <h2>Getting Started Process</h2>
                <div class="steps-container">
                    <div class="step-item">
                        <div class="step-number-circle">1</div>
                        <div class="step-content">
                            <h3>Choose Your Path</h3>
                            <p>Select from Community Creation, Participation, or Curation based on your goals</p>
                        </div>
                    </div>
                    
                    <div class="step-connector"></div>
                    
                    <div class="step-item">
                        <div class="step-number-circle">2</div>
                        <div class="step-content">
                            <h3>Set Up Profile</h3>
                            <p>Complete platform onboarding and configure your community preferences</p>
                        </div>
                    </div>
                    
                    <div class="step-connector"></div>
                    
                    <div class="step-item">
                        <div class="step-number-circle">3</div>
                        <div class="step-content">
                            <h3>Define Objectives</h3>
                            <p>Establish community goals and success metrics for measurable growth</p>
                        </div>
                    </div>
                    
                    <div class="step-connector"></div>
                    
                    <div class="step-item">
                        <div class="step-number-circle">4</div>
                        <div class="step-content">
                            <h3>Launch First Quest</h3>
                            <p>Start with simple engagement activities to build momentum</p>
                        </div>
                    </div>
                    
                    <div class="step-connector"></div>
                    
                    <div class="step-item">
                        <div class="step-number-circle">5</div>
                        <div class="step-content">
                            <h3>Monitor and Iterate</h3>
                            <p>Use feedback loops for continuous improvement and optimization</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Detailed How It Works Section -->
        <section id="detailed-how-it-works" class="content-section">
            <h1>More Detailed How It Works</h1>
            
            <div class="technical-architecture">
                <h2>Technical Architecture</h2>
                <div class="architecture-card">
                    <p class="architecture-intro">Skylark operates as a comprehensive engagement platform with multiple integrated modules:</p>
                    
                    <div class="features-section">
                        <h3>Core Platform Features:</h3>
                        <div class="features-grid">
                            <div class="feature-item">
                                <div class="feature-icon">⚙️</div>
                                <span>Quest creation and management system</span>
                            </div>
                            <div class="feature-item">
                                <div class="feature-icon">📊</div>
                                <span>Real-time analytics and insights</span>
                            </div>
                            <div class="feature-item">
                                <div class="feature-icon">🎁</div>
                                <span>Token reward distribution</span>
                            </div>
                            <div class="feature-item">
                                <div class="feature-icon">🗳️</div>
                                <span>Community governance tools</span>
                            </div>
                            <div class="feature-item">
                                <div class="feature-icon">📱</div>
                                <span>Multi-modal engagement tracking</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="integration-section">
                        <h3>Integration Capabilities:</h3>
                        <div class="integration-grid">
                            <div class="integration-item">
                                <div class="integration-icon">🔌</div>
                                <span>API access for custom integrations</span>
                            </div>
                            <div class="integration-item">
                                <div class="integration-icon">🏢</div>
                                <span>White-label solutions for enterprise clients</span>
                            </div>
                            <div class="integration-item">
                                <div class="integration-icon">🌐</div>
                                <span>Cross-platform compatibility</span>
                            </div>
                            <div class="integration-item">
                                <div class="integration-icon">📱</div>
                                <span>Mobile-first design approach</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Tokenomics Section -->
        <section id="tokenomics" class="content-section">
            <h1>Tokenomics</h1>
            
            <div class="token-hero">
                <h2>$NOVA Token Utility</h2>
                <div class="token-description">
                    <p>The $Nova token transforms everyday engagement into economic power by unlocking rewards, fueling community treasuries, governing platform direction, and activating user-owned data.</p>
                </div>
            </div>
            
            <div class="token-utilities">
                <h3>Four Core Utilities:</h3>
                <div class="utilities-grid">
                    <div class="utility-card">
                        <div class="utility-icon">🏦</div>
                        <h4>Community Pools</h4>
                        <p>$Nova is the seed asset for communities to launch their own pools and treasuries.</p>
                    </div>
                    
                    <div class="utility-card">
                        <div class="utility-icon">📈</div>
                        <h4>Staking Rewards</h4>
                        <p>Token staking aligns with platform growth, redistributing referral/sponsor revenues back to holders.</p>
                    </div>
                    
                    <div class="utility-card">
                        <div class="utility-icon">🗳️</div>
                        <h4>Governance</h4>
                        <p>Token holders influence Skylark's evolution, ensuring community-driven development.</p>
                    </div>
                    
                    <div class="utility-card">
                        <div class="utility-icon">🍯</div>
                        <h4>Nectar Pools</h4>
                        <p>Reserve Pools for sponsoring Community Engagement and activation funding.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Refer and Earn Section -->
        <section id="refer-and-earn" class="content-section">
            <h1>Refer and Earn</h1>
            
            <div class="referral-mechanics">
                <h2>Referral Mechanics</h2>
                <div class="mechanics-card">
                    <p class="mechanics-intro">The referral system is integrated into the core tokenomics, where:</p>
                    
                    <div class="mechanics-list">
                        <div class="mechanic-item">
                            <div class="mechanic-icon">🌱</div>
                            <div class="mechanic-content">
                                <h4>Community growth directly benefits existing members</h4>
                                <p>Every new member adds value to the existing network through increased activity and engagement</p>
                            </div>
                        </div>
                        
                        <div class="mechanic-item">
                            <div class="mechanic-icon">💰</div>
                            <div class="mechanic-content">
                                <h4>Staking rewards include referral revenue distribution</h4>
                                <p>Token holders receive a share of revenue generated from successful referrals</p>
                            </div>
                        </div>
                        
                        <div class="mechanic-item">
                            <div class="mechanic-icon">🔗</div>
                            <div class="mechanic-content">
                                <h4>Network effects amplify individual and community value</h4>
                                <p>The value of participation increases exponentially with network growth</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Partnership Ecosystem Section -->
        <section id="partnership-ecosystem" class="content-section">
            <h1>Partnership/Activation Ecosystem</h1>
            
            <div class="current-partnerships">
                <h2>Current Partnerships</h2>
                <div class="partnerships-grid">
                    <div class="partnership-item">
                        <h4>Blockscout Partnership</h4>
                        <span class="partnership-date">Sept. 2024</span>
                    </div>
                    <div class="partnership-item">
                        <h4>Clarity Act</h4>
                    </div>
                    <div class="partnership-item">
                        <h4>Mezzari</h4>
                    </div>
                    <div class="partnership-item">
                        <h4>Atlanta Blockchain Center</h4>
                    </div>
                    <div class="partnership-item">
                        <h4>Bookstore Gallery</h4>
                    </div>
                    <div class="partnership-item">
                        <h4>Peter's Street Station</h4>
                    </div>
                </div>
            </div>
            
            <div class="accomplishments-timeline">
                <h2>Accomplishments & Timeline</h2>
                <div class="timeline-card">
                    <h3>Bootstrapped Journey:</h3>
                    <div class="timeline">
                        <div class="timeline-item">
                            <div class="timeline-year">2023</div>
                            <div class="timeline-content">
                                <p>Bootstrapped founding, Immutable Founders program</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-year">2024</div>
                            <div class="timeline-content">
                                <p>OVHCloud Startup Program, ThirdWeb Start-up Program, ThirdWeb Crypto + AI Start-up Program</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-year">May 2024</div>
                            <div class="timeline-content">
                                <p>MVP Launched</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-year">Sept 2024</div>
                            <div class="timeline-content">
                                <p>Blockscout Partnership</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-year">Feb 2025</div>
                            <div class="timeline-content">
                                <p>100+ Activations milestone</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-year">March 2025</div>
                            <div class="timeline-content">
                                <p>CAMP L2 Community Partner</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-year">June 2025</div>
                            <div class="timeline-content">
                                <p>20+ Communities milestone</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Skylark Ecosystem Section -->
        <section id="skylark-ecosystem" class="content-section">
            <h1>Skylark Ecosystem</h1>
            
            <div class="ecosystem-overview">
                <h2>Product Ecosystem Overview</h2>
                <div class="ecosystem-card">
                    <p class="ecosystem-intro">The Skylark ecosystem consists of integrated products and services:</p>
                    
                    <div class="products-grid">
                        <div class="product-item">
                            <div class="product-header">
                                <h4>Skylark</h4>
                                <span class="status-badge live">LIVE</span>
                            </div>
                            <div class="product-description">
                                <p>Our Flagship product for Community Engagement</p>
                                <p class="sub-description">Token utility across the Skylark Ecosystem</p>
                            </div>
                        </div>
                        
                        <div class="product-item">
                            <div class="product-header">
                                <h4>$Nova</h4>
                                <span class="status-badge development">SEPT</span>
                            </div>
                            <div class="product-description">
                                <p>Native token for ecosystem governance and rewards</p>
                            </div>
                        </div>
                        
                        <div class="product-item">
                            <div class="product-header">
                                <h4>Blossom Agent Framework</h4>
                                <span class="status-badge development">DEV</span>
                            </div>
                            <div class="product-description">
                                <p>Consists of AI Agent Models that help communities verify and maximize engagement</p>
                            </div>
                        </div>
                        
                        <div class="product-item">
                            <div class="product-header">
                                <h4>Currents</h4>
                                <span class="status-badge deploy">DEPLOY</span>
                            </div>
                            <div class="product-description">
                                <p>Event Scheduling Module with NFT Ticketing</p>
                            </div>
                        </div>
                        
                        <div class="product-item">
                            <div class="product-header">
                                <h4>Spark</h4>
                                <span class="status-badge live">LIVE</span>
                            </div>
                            <div class="product-description">
                                <p>Co-Creation and AI Art Engagements (Education focus)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="team-section">
                <h2>Team</h2>
                <div class="team-grid">
                    <div class="team-member">
                        <h4>Joe Lewis</h4>
                        <span class="team-role">Founder</span>
                    </div>
                    
                    <div class="team-member">
                        <h4>Awais Muhammad</h4>
                        <span class="team-role">Engineering Lead</span>
                    </div>
                    
                    <div class="team-member">
                        <h4>Dr. Scruse, Quiet Stack</h4>
                        <span class="team-role">AI Model and Insights</span>
                    </div>
                    
                    <div class="team-member">
                        <h4>Arham Aamir</h4>
                        <span class="team-role">Ecosystem Lead</span>
                    </div>
                    
                    <div class="team-member">
                        <h4>Anthony Mathis</h4>
                        <span class="team-role">BD & Partnerships</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Other Products Section -->
        <section id="other-products" class="content-section">
            <h1>Other Products</h1>
            
            <div class="roadmap-section">
                <h2>Roadmap & Future Development</h2>
                <div class="roadmap-card">
                    <h3>Upcoming Features:</h3>
                    <div class="roadmap-grid">
                        <div class="roadmap-item">
                            <div class="roadmap-icon">🎯</div>
                            <h4>More Quest Types/Token features</h4>
                            <p>Expanded engagement mechanisms and enhanced token functionality</p>
                        </div>
                        
                        <div class="roadmap-item">
                            <div class="roadmap-icon">🔧</div>
                            <h4>Ecosystem of Skylark Apps</h4>
                            <p>Integrated application suite for comprehensive community management</p>
                        </div>
                        
                        <div class="roadmap-item">
                            <div class="roadmap-icon">🤝</div>
                            <h4>Community Activations and Partnerships</h4>
                            <p>Expanded collaboration network and partnership opportunities</p>
                        </div>
                        
                        <div class="roadmap-item">
                            <div class="roadmap-icon">⛓️</div>
                            <h4>Verifiable Engagement Data Onchain</h4>
                            <p>Blockchain-verified metrics and transparent engagement tracking</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="ai-principles">
                <h2>NOVA AI Principles</h2>
                <div class="principles-card">
                    <p class="principles-intro">The platform operates on core AI principles:</p>
                    
                    <div class="principles-grid">
                        <div class="principle-item">
                            <div class="principle-icon">⚡</div>
                            <h4>OPTIMIZE</h4>
                            <p>Continuous improvement of engagement metrics and platform performance</p>
                        </div>
                        
                        <div class="principle-item">
                            <div class="principle-icon">🌱</div>
                            <h4>NURTURE</h4>
                            <p>Community growth and development through sustainable practices</p>
                        </div>
                        
                        <div class="principle-item">
                            <div class="principle-icon">👁️</div>
                            <h4>VISUALIZE</h4>
                            <p>Clear data representation and actionable insights</p>
                        </div>
                        
                        <div class="principle-item">
                            <div class="principle-icon">📢</div>
                            <h4>AMPLIFY</h4>
                            <p>Scaling successful engagement patterns across the ecosystem</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="final-cta">
                <h2>Ready to Transform Your Community Engagement?</h2>
                <p>Join the Skylark ecosystem and start building meaningful, rewarding community connections today.</p>
                <div class="cta-buttons">
                    <a href="#getting-started" class="cta-button">Get Started Now</a>
                    <a href="#tokenomics" class="cta-button secondary">Learn About $NOVA</a>
                </div>
            </div>
        </section>

        <!-- Whitepaper Section -->
        <section id="whitepaper" class="content-section">
            <h1>Skylark Platform Whitepaper</h1>
            <div class="whitepaper-meta">
                <p class="whitepaper-subtitle">Transforming Engagement Through Gamified Community Quests</p>
                <p class="whitepaper-version">Version 1.0 | September 2024</p>
            </div>
            
            <div class="whitepaper-toc">
                <h2>Table of Contents</h2>
                <ol class="toc-list">
                    <li><a href="#wp-executive-summary">Executive Summary</a></li>
                    <li><a href="#wp-problem-statement">Problem Statement</a></li>
                    <li><a href="#wp-solution-overview">Solution Overview</a></li>
                    <li><a href="#wp-technical-architecture">Technical Architecture</a></li>
                    <li><a href="#wp-tokenomics">Token Economics ($NOVA)</a></li>
                    <li><a href="#wp-business-model">Business Model</a></li>
                    <li><a href="#wp-market-analysis">Market Analysis</a></li>
                    <li><a href="#wp-competitive-advantage">Competitive Advantage</a></li>
                    <li><a href="#wp-roadmap">Roadmap</a></li>
                    <li><a href="#wp-team">Team & Governance</a></li>
                    <li><a href="#wp-risk-analysis">Risk Analysis</a></li>
                    <li><a href="#wp-conclusion">Conclusion</a></li>
                </ol>
            </div>

            <section id="wp-executive-summary" class="whitepaper-section">
                <h2>1. Executive Summary</h2>
                <div class="executive-summary">
                    <p class="section-intro">Skylark represents a paradigm shift in community engagement, moving from traditional loyalty programs to a comprehensive, gamified ecosystem that bridges digital and physical experiences.</p>
                    
                    <div class="key-highlights">
                        <h3>Key Value Propositions:</h3>
                        <div class="highlight-grid">
                            <div class="highlight-item">
                                <h4>Revolutionary Engagement Model</h4>
                                <p>Transforms passive consumption into active community participation through multi-modal quest systems that connect online advocacy with real-world community building.</p>
                            </div>
                            <div class="highlight-item">
                                <h4>Data-Driven Community Insights</h4>
                                <p>Provides unprecedented analytics and behavioral insights through opt-in data monetization, creating sustainable competitive advantages for communities.</p>
                            </div>
                            <div class="highlight-item">
                                <h4>Tokenized Value Creation</h4>
                                <p>Implements utility-linked reward mechanisms through $NOVA token integration, ensuring sustainable ecosystem economics and participant motivation.</p>
                            </div>
                        </div>
                    </div>

                    <div class="market-position">
                        <h3>Market Position:</h3>
                        <p>Positioned to capture significant market share in the $25B data monetization industry by addressing the fundamental gap between brand engagement desires and community participation realities. Current traction includes 750+ early adopters, 100+ activations, and 20+ active communities, demonstrating validated product-market fit.</p>
                    </div>
                </div>
            </section>

            <section id="wp-problem-statement" class="whitepaper-section">
                <h2>2. Problem Statement</h2>
                <div class="problem-analysis">
                    <div class="problem-overview">
                        <h3>The Engagement Crisis</h3>
                        <p>Modern communities face an unprecedented challenge in maintaining authentic engagement. Traditional loyalty programs fail to create meaningful connections, resulting in declining participation rates and superficial brand relationships.</p>
                    </div>

                    <div class="problem-breakdown">
                        <h3>Core Challenges:</h3>
                        <div class="problem-categories">
                            <div class="problem-category">
                                <h4>1. Lack of Meaningful Insights</h4>
                                <div class="problem-details">
                                    <p><strong>Challenge:</strong> Communities operate with limited understanding of participant motivations, preferences, and behavioral patterns.</p>
                                    <p><strong>Impact:</strong> Results in misaligned initiatives, wasted resources, and declining engagement over time.</p>
                                    <p><strong>Current Solutions:</strong> Generic analytics tools that provide surface-level metrics without actionable insights.</p>
                                </div>
                            </div>

                            <div class="problem-category">
                                <h4>2. Intermediary Dependencies</h4>
                                <div class="problem-details">
                                    <p><strong>Challenge:</strong> Multiple middlemen create friction, reduce direct connection, and extract value from community relationships.</p>
                                    <p><strong>Impact:</strong> Increased costs, delayed feedback loops, and diluted community authenticity.</p>
                                    <p><strong>Current Solutions:</strong> Platform-dependent engagement strategies that limit community ownership and control.</p>
                                </div>
                            </div>

                            <div class="problem-category">
                                <h4>3. Insufficient Participation Incentives</h4>
                                <div class="problem-details">
                                    <p><strong>Challenge:</strong> Traditional rewards lack meaningful utility and fail to motivate sustained engagement.</p>
                                    <p><strong>Impact:</strong> High churn rates, one-time participation patterns, and community stagnation.</p>
                                    <p><strong>Current Solutions:</strong> Points-based systems that provide no real value or tokenized rewards without utility backing.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="market-validation">
                        <h3>Market Validation:</h3>
                        <div class="validation-stats">
                            <div class="stat-item">
                                <span class="stat-number">68%</span>
                                <p>of customers desire deeper brand connections through experiences, curated content, and co-creation opportunities</p>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">$25B</span>
                                <p>market opportunity in data monetization industry, growing at 22% CAGR</p>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">43%</span>
                                <p>of loyalty program members are inactive, representing massive untapped potential</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-solution-overview" class="whitepaper-section">
                <h2>3. Solution Overview</h2>
                <div class="solution-architecture">
                    <div class="solution-intro">
                        <h3>Skylark's Comprehensive Approach</h3>
                        <p>Skylark addresses these challenges through an integrated platform that combines gamified quest mechanics, real-world activation capabilities, and blockchain-based incentive systems to create sustainable, authentic community engagement.</p>
                    </div>

                    <div class="solution-components">
                        <h3>Core Platform Components:</h3>
                        
                        <div class="component-detail">
                            <h4>1. Multi-Modal Quest System</h4>
                            <div class="component-breakdown">
                                <p><strong>Digital Engagement Layer:</strong></p>
                                <ul>
                                    <li>Interactive polls and surveys with real-time analytics</li>
                                    <li>Social media amplification campaigns</li>
                                    <li>Educational content completion tracking</li>
                                    <li>Community contribution recognition systems</li>
                                </ul>
                                
                                <p><strong>Physical Activation Layer:</strong></p>
                                <ul>
                                    <li>Geo-location based check-ins and reviews</li>
                                    <li>IRL event participation verification</li>
                                    <li>Local community building initiatives</li>
                                    <li>Real-world skill demonstration challenges</li>
                                </ul>
                                
                                <p><strong>Integration Benefits:</strong></p>
                                <ul>
                                    <li>Bridges online advocacy with offline community building</li>
                                    <li>Creates comprehensive participant journey mapping</li>
                                    <li>Enables unprecedented engagement depth measurement</li>
                                </ul>
                            </div>
                        </div>

                        <div class="component-detail">
                            <h4>2. Advanced Analytics Engine</h4>
                            <div class="component-breakdown">
                                <p><strong>Data Collection Framework:</strong></p>
                                <ul>
                                    <li>Opt-in behavioral tracking across digital and physical touchpoints</li>
                                    <li>Preference mapping through engagement pattern analysis</li>
                                    <li>Community sentiment analysis and trend identification</li>
                                    <li>Predictive modeling for engagement optimization</li>
                                </ul>
                                
                                <p><strong>Insight Generation:</strong></p>
                                <ul>
                                    <li>Real-time community health dashboards</li>
                                    <li>Actionable recommendations for engagement improvement</li>
                                    <li>ROI tracking for community initiatives</li>
                                    <li>Competitive benchmarking and market positioning</li>
                                </ul>
                            </div>
                        </div>

                        <div class="component-detail">
                            <h4>3. Blockchain-Integrated Reward System</h4>
                            <div class="component-breakdown">
                                <p><strong>$NOVA Token Utility:</strong></p>
                                <ul>
                                    <li>Platform governance participation rights</li>
                                    <li>Premium feature access and upgrade capabilities</li>
                                    <li>Marketplace transactions for community services</li>
                                    <li>Staking rewards for long-term platform commitment</li>
                                </ul>
                                
                                <p><strong>Incentive Mechanisms:</strong></p>
                                <ul>
                                    <li>Performance-based reward distribution</li>
                                    <li>Community contribution recognition</li>
                                    <li>Referral program integration</li>
                                    <li>Achievement milestone celebration</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="engagement-funnel">
                        <h3>The Skylark Engagement Funnel:</h3>
                        <div class="funnel-detailed">
                            <div class="funnel-stage-detailed">
                                <div class="stage-number">1</div>
                                <div class="stage-content">
                                    <h4>Discovery & Initial Engagement</h4>
                                    <p>Participants discover communities through organic social media, influencer partnerships, or direct invitations. Initial engagement begins with low-barrier digital actions like polls, social follows, or content consumption.</p>
                                    <p><strong>Metrics:</strong> Click-through rates, initial sign-up conversions, first-action completion</p>
                                </div>
                            </div>
                            
                            <div class="funnel-arrow">↓</div>
                            
                            <div class="funnel-stage-detailed">
                                <div class="stage-number">2</div>
                                <div class="stage-content">
                                    <h4>Deepening Participation</h4>
                                    <p>As participants complete initial quests, they unlock more complex challenges requiring greater investment. This includes detailed surveys, content creation, community feedback provision, and peer interaction.</p>
                                    <p><strong>Metrics:</strong> Quest completion rates, time-to-deeper-engagement, repeat participation frequency</p>
                                </div>
                            </div>
                            
                            <div class="funnel-arrow">↓</div>
                            
                            <div class="funnel-stage-detailed">
                                <div class="stage-number">3</div>
                                <div class="stage-content">
                                    <h4>Real-World Integration</h4>
                                    <p>High-engagement participants transition to IRL activities including location-based check-ins, event attendance, local community building, and real-world skill demonstration.</p>
                                    <p><strong>Metrics:</strong> IRL participation rates, location verification success, event attendance correlation</p>
                                </div>
                            </div>
                            
                            <div class="funnel-arrow">↓</div>
                            
                            <div class="funnel-stage-detailed">
                                <div class="stage-number">4</div>
                                <div class="stage-content">
                                    <h4>Community Leadership & Advocacy</h4>
                                    <p>Top participants become community ambassadors, content creators, and platform advocates. They help onboard new members, create valuable content, and drive community growth through referrals and organic promotion.</p>
                                    <p><strong>Metrics:</strong> Referral success rates, content creation volume, community leadership indicators</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-technical-architecture" class="whitepaper-section">
                <h2>4. Technical Architecture</h2>
                <div class="technical-overview">
                    <div class="architecture-intro">
                        <h3>Platform Infrastructure</h3>
                        <p>Skylark's technical architecture prioritizes scalability, security, and seamless user experience while maintaining blockchain integration for transparency and tokenized rewards.</p>
                    </div>

                    <div class="architecture-layers">
                        <h3>System Architecture Layers:</h3>
                        
                        <div class="layer-detail">
                            <h4>1. Frontend Application Layer</h4>
                            <div class="layer-breakdown">
                                <p><strong>Web Application:</strong></p>
                                <ul>
                                    <li>React-based responsive web interface</li>
                                    <li>Progressive Web App (PWA) capabilities</li>
                                    <li>Real-time updates through WebSocket connections</li>
                                    <li>Accessibility-compliant design (WCAG 2.1)</li>
                                </ul>
                                
                                <p><strong>Mobile Applications:</strong></p>
                                <ul>
                                    <li>Native iOS and Android applications</li>
                                    <li>Cross-platform development using React Native</li>
                                    <li>Offline capability for quest completion</li>
                                    <li>Push notification system for engagement prompts</li>
                                </ul>
                            </div>
                        </div>

                        <div class="layer-detail">
                            <h4>2. API Gateway & Microservices</h4>
                            <div class="layer-breakdown">
                                <p><strong>API Management:</strong></p>
                                <ul>
                                    <li>GraphQL and REST API endpoints</li>
                                    <li>Rate limiting and request validation</li>
                                    <li>Authentication and authorization layers</li>
                                    <li>API versioning and backward compatibility</li>
                                </ul>
                                
                                <p><strong>Core Microservices:</strong></p>
                                <ul>
                                    <li>User Management Service</li>
                                    <li>Quest Engine Service</li>
                                    <li>Reward Distribution Service</li>
                                    <li>Analytics and Reporting Service</li>
                                    <li>Notification Service</li>
                                    <li>Community Management Service</li>
                                </ul>
                            </div>
                        </div>

                        <div class="layer-detail">
                            <h4>3. Blockchain Integration Layer</h4>
                            <div class="layer-breakdown">
                                <p><strong>Smart Contract Architecture:</strong></p>
                                <ul>
                                    <li>ERC-20 compliant $NOVA token contract</li>
                                    <li>Reward distribution automation contracts</li>
                                    <li>Governance voting mechanism contracts</li>
                                    <li>Multi-signature wallet security implementation</li>
                                </ul>
                                
                                <p><strong>Blockchain Network Strategy:</strong></p>
                                <ul>
                                    <li>Primary deployment on Ethereum mainnet</li>
                                    <li>Layer 2 scaling solutions (Polygon, Arbitrum)</li>
                                    <li>Cross-chain bridge development for multi-network support</li>
                                    <li>Gas optimization through batch transactions</li>
                                </ul>
                            </div>
                        </div>

                        <div class="layer-detail">
                            <h4>4. Data Infrastructure Layer</h4>
                            <div class="layer-breakdown">
                                <p><strong>Database Systems:</strong></p>
                                <ul>
                                    <li>PostgreSQL for transactional data</li>
                                    <li>MongoDB for unstructured content</li>
                                    <li>Redis for caching and session management</li>
                                    <li>InfluxDB for time-series analytics data</li>
                                </ul>
                                
                                <p><strong>Analytics Pipeline:</strong></p>
                                <ul>
                                    <li>Apache Kafka for real-time data streaming</li>
                                    <li>Apache Spark for large-scale data processing</li>
                                    <li>Elasticsearch for search and log analytics</li>
                                    <li>TensorFlow for machine learning model deployment</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="security-framework">
                        <h3>Security & Privacy Framework:</h3>
                        <div class="security-measures">
                            <div class="security-category">
                                <h4>Data Protection:</h4>
                                <ul>
                                    <li>End-to-end encryption for sensitive data</li>
                                    <li>GDPR and CCPA compliance implementation</li>
                                    <li>Zero-knowledge proof integration for privacy</li>
                                    <li>Regular security audits and penetration testing</li>
                                </ul>
                            </div>
                            
                            <div class="security-category">
                                <h4>Blockchain Security:</h4>
                                <ul>
                                    <li>Multi-signature wallet requirements</li>
                                    <li>Time-locked contract upgrades</li>
                                    <li>Formal verification of critical smart contracts</li>
                                    <li>Bug bounty program for vulnerability discovery</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-tokenomics" class="whitepaper-section">
                <h2>5. Token Economics ($NOVA)</h2>
                <div class="tokenomics-overview">
                    <div class="token-intro">
                        <h3>$NOVA Token Utility Framework</h3>
                        <p>The $NOVA token serves as the cornerstone of the Skylark ecosystem, providing utility, governance rights, and incentive alignment across all platform participants.</p>
                    </div>

                    <div class="token-distribution">
                        <h3>Token Distribution Model:</h3>
                        <div class="distribution-chart">
                            <div class="distribution-item">
                                <div class="allocation-percent">35%</div>
                                <div class="allocation-details">
                                    <h4>Community Rewards Pool</h4>
                                    <p>Distributed over 5 years through quest completion, community building, and platform engagement</p>
                                </div>
                            </div>
                            
                            <div class="distribution-item">
                                <div class="allocation-percent">25%</div>
                                <div class="allocation-details">
                                    <h4>Team & Advisors</h4>
                                    <p>4-year vesting schedule with 1-year cliff to ensure long-term alignment</p>
                                </div>
                            </div>
                            
                            <div class="distribution-item">
                                <div class="allocation-percent">20%</div>
                                <div class="allocation-details">
                                    <h4>Ecosystem Development</h4>
                                    <p>Platform development, partnerships, and infrastructure scaling</p>
                                </div>
                            </div>
                            
                            <div class="distribution-item">
                                <div class="allocation-percent">15%</div>
                                <div class="allocation-details">
                                    <h4>Strategic Investors</h4>
                                    <p>Private funding rounds with staged release tied to platform milestones</p>
                                </div>
                            </div>
                            
                            <div class="distribution-item">
                                <div class="allocation-percent">5%</div>
                                <div class="allocation-details">
                                    <h4>Public Sale</h4>
                                    <p>Community-driven distribution to ensure broad accessibility</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="utility-mechanisms">
                        <h3>Core Utility Mechanisms:</h3>
                        
                        <div class="utility-category">
                            <h4>1. Platform Governance</h4>
                            <div class="utility-details">
                                <p><strong>Voting Rights:</strong> Token holders participate in platform governance decisions including feature development, fee structures, and ecosystem fund allocation.</p>
                                <p><strong>Proposal System:</strong> Community members can submit improvement proposals with token-weighted voting mechanisms.</p>
                                <p><strong>Delegation Options:</strong> Token holders can delegate voting power to trusted community members or expert advisors.</p>
                            </div>
                        </div>

                        <div class="utility-category">
                            <h4>2. Premium Platform Access</h4>
                            <div class="utility-details">
                                <p><strong>Advanced Analytics:</strong> Enhanced community insights and predictive modeling tools.</p>
                                <p><strong>Custom Quest Creation:</strong> Advanced quest design tools and automation capabilities.</p>
                                <p><strong>Priority Support:</strong> Dedicated customer success and technical support services.</p>
                            </div>
                        </div>

                        <div class="utility-category">
                            <h4>3. Marketplace Transactions</h4>
                            <div class="utility-details">
                                <p><strong>Service Marketplace:</strong> Payment for community management, content creation, and specialized services.</p>
                                <p><strong>Quest Sponsorship:</strong> Brands and organizations sponsor community quests using $NOVA tokens.</p>
                                <p><strong>Data Licensing:</strong> Communities monetize anonymized insights through token-based licensing agreements.</p>
                            </div>
                        </div>

                        <div class="utility-category">
                            <h4>4. Staking & Rewards</h4>
                            <div class="utility-details">
                                <p><strong>Platform Staking:</strong> Long-term token holders earn yield through platform fee sharing.</p>
                                <p><strong>Community Staking:</strong> Participants stake tokens to access exclusive community features and events.</p>
                                <p><strong>Validator Rewards:</strong> Network security participation through proof-of-stake mechanisms.</p>
                            </div>
                        </div>
                    </div>

                    <div class="economic-model">
                        <h3>Sustainable Economics Model:</h3>
                        <div class="economic-flow">
                            <div class="flow-stage">
                                <h4>Value Creation</h4>
                                <p>Communities create value through engagement, data generation, and ecosystem participation</p>
                            </div>
                            <div class="flow-arrow">→</div>
                            <div class="flow-stage">
                                <h4>Token Distribution</h4>
                                <p>Value is distributed to participants through quest rewards, staking yields, and governance participation</p>
                            </div>
                            <div class="flow-arrow">→</div>
                            <div class="flow-stage">
                                <h4>Ecosystem Growth</h4>
                                <p>Increased participation drives platform utility, token demand, and sustainable value appreciation</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-business-model" class="whitepaper-section">
                <h2>6. Business Model</h2>
                <div class="business-model-analysis">
                    <div class="model-overview">
                        <h3>Multi-Revenue Stream Strategy</h3>
                        <p>Skylark employs a diversified revenue model that creates sustainable value for all ecosystem participants while maintaining platform growth and development funding.</p>
                    </div>

                    <div class="revenue-streams-detailed">
                        <h3>Primary Revenue Streams:</h3>
                        
                        <div class="revenue-stream">
                            <h4>1. SaaS Platform Subscriptions</h4>
                            <div class="stream-breakdown">
                                <p><strong>Target Market:</strong> Communities, brands, and organizations seeking engagement solutions</p>
                                
                                <div class="pricing-tiers">
                                    <div class="tier">
                                        <h5>Starter Tier ($99/month)</h5>
                                        <ul>
                                            <li>Up to 1,000 community members</li>
                                            <li>Basic quest templates</li>
                                            <li>Standard analytics dashboard</li>
                                            <li>Email support</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="tier">
                                        <h5>Professional Tier ($499/month)</h5>
                                        <ul>
                                            <li>Up to 10,000 community members</li>
                                            <li>Custom quest creation tools</li>
                                            <li>Advanced analytics and insights</li>
                                            <li>Priority support and onboarding</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="tier">
                                        <h5>Enterprise Tier ($2,499/month)</h5>
                                        <ul>
                                            <li>Unlimited community members</li>
                                            <li>White-label platform options</li>
                                            <li>Custom integrations and API access</li>
                                            <li>Dedicated customer success manager</li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <p><strong>Revenue Projection:</strong> $50M ARR potential with 1,000 enterprise clients</p>
                            </div>
                        </div>

                        <div class="revenue-stream">
                            <h4>2. Data Monetization Services</h4>
                            <div class="stream-breakdown">
                                <p><strong>Value Proposition:</strong> Anonymized, aggregated community insights for market research and strategic planning</p>
                                
                                <div class="data-products">
                                    <div class="data-product">
                                        <h5>Market Research Reports</h5>
                                        <p>Industry-specific engagement trends and consumer behavior analysis ($10k-$50k per report)</p>
                                    </div>
                                    
                                    <div class="data-product">
                                        <h5>Custom Analytics Consulting</h5>
                                        <p>Tailored insights and strategic recommendations based on community data ($25k-$100k per engagement)</p>
                                    </div>
                                    
                                    <div class="data-product">
                                        <h5>Real-time Data Feeds</h5>
                                        <p>API access to anonymized engagement metrics and trend data ($5k-$25k monthly subscriptions)</p>
                                    </div>
                                </div>
                                
                                <p><strong>Revenue Projection:</strong> $25M annual potential through data licensing and consulting</p>
                            </div>
                        </div>

                        <div class="revenue-stream">
                            <h4>3. Activation Sponsorship Marketplace</h4>
                            <div class="stream-breakdown">
                                <p><strong>Business Model:</strong> Brands sponsor community quests and activations, paying platform fees for access and analytics</p>
                                
                                <div class="sponsorship-types">
                                    <div class="sponsorship-type">
                                        <h5>Quest Sponsorships</h5>
                                        <p>Brands sponsor specific community challenges with integrated marketing opportunities (15% platform fee on sponsorship amounts)</p>
                                    </div>
                                    
                                    <div class="sponsorship-type">
                                        <h5>Event Partnerships</h5>
                                        <p>IRL event sponsorships with digital integration and comprehensive analytics (20% platform fee)</p>
                                    </div>
                                    
                                    <div class="sponsorship-type">
                                        <h5>Brand Ambassador Programs</h5>
                                        <p>Long-term partnerships connecting brands with high-engagement community members (10% ongoing fee)</p>
                                    </div>
                                </div>
                                
                                <p><strong>Revenue Projection:</strong> $75M annual potential with scaled marketplace adoption</p>
                            </div>
                        </div>

                        <div class="revenue-stream">
                            <h4>4. Token Economy Revenue</h4>
                            <div class="stream-breakdown">
                                <p><strong>Mechanism:</strong> Platform fees and transaction revenues within the $NOVA token ecosystem</p>
                                
                                <div class="token-revenues">
                                    <div class="token-revenue">
                                        <h5>Transaction Fees</h5>
                                        <p>2-5% fee on token-based marketplace transactions and reward distributions</p>
                                    </div>
                                    
                                    <div class="token-revenue">
                                        <h5>Staking Pool Management</h5>
                                        <p>10% fee on staking rewards for platform-managed pools and services</p>
                                    </div>
                                    
                                    <div class="token-revenue">
                                        <h5>Premium Token Features</h5>
                                        <p>Token-gated access to advanced platform features and exclusive content</p>
                                    </div>
                                </div>
                                
                                <p><strong>Revenue Projection:</strong> $20M annual potential with mature token ecosystem</p>
                            </div>
                        </div>
                    </div>

                    <div class="unit-economics">
                        <h3>Unit Economics Analysis:</h3>
                        <div class="economics-metrics">
                            <div class="metric-category">
                                <h4>Customer Acquisition</h4>
                                <div class="metrics">
                                    <div class="metric">
                                        <span class="metric-label">Average CAC:</span>
                                        <span class="metric-value">$500</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Payback Period:</span>
                                        <span class="metric-value">8 months</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Annual Churn Rate:</span>
                                        <span class="metric-value">15%</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="metric-category">
                                <h4>Lifetime Value</h4>
                                <div class="metrics">
                                    <div class="metric">
                                        <span class="metric-label">Average LTV:</span>
                                        <span class="metric-value">$8,500</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">LTV:CAC Ratio:</span>
                                        <span class="metric-value">17:1</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Gross Margin:</span>
                                        <span class="metric-value">85%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-market-analysis" class="whitepaper-section">
                <h2>7. Market Analysis</h2>
                <div class="market-research">
                    <div class="market-size">
                        <h3>Total Addressable Market (TAM)</h3>
                        <div class="tam-breakdown">
                            <div class="market-segment">
                                <div class="segment-size">$128B</div>
                                <div class="segment-details">
                                    <h4>Global Digital Marketing</h4>
                                    <p>Total spending on digital marketing and customer engagement platforms</p>
                                </div>
                            </div>
                            
                            <div class="market-segment">
                                <div class="segment-size">$25B</div>
                                <div class="segment-details">
                                    <h4>Data Monetization</h4>
                                    <p>Customer data platform and analytics services market, growing at 22% CAGR</p>
                                </div>
                            </div>
                            
                            <div class="market-segment">
                                <div class="segment-size">$8B</div>
                                <div class="segment-details">
                                    <h4>Loyalty & Engagement</h4>
                                    <p>Customer loyalty program management and engagement platform market</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="serviceable-market">
                        <h3>Serviceable Addressable Market (SAM)</h3>
                        <div class="sam-analysis">
                            <div class="sam-segment">
                                <h4>Primary Target: Mid-Market to Enterprise Organizations</h4>
                                <div class="segment-metrics">
                                    <div class="metric">
                                        <span class="metric-label">Market Size:</span>
                                        <span class="metric-value">$15B</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Target Organizations:</span>
                                        <span class="metric-value">50,000+</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Average Deal Size:</span>
                                        <span class="metric-value">$25k-$500k annually</span>
                                    </div>
                                </div>
                                <p>Organizations with existing community initiatives seeking enhanced engagement and analytics capabilities</p>
                            </div>
                            
                            <div class="sam-segment">
                                <h4>Secondary Target: Creator Economy & Influencers</h4>
                                <div class="segment-metrics">
                                    <div class="metric">
                                        <span class="metric-label">Market Size:</span>
                                        <span class="metric-value">$5B</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Target Creators:</span>
                                        <span class="metric-value">2M+</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Average Deal Size:</span>
                                        <span class="metric-value">$1k-$50k annually</span>
                                    </div>
                                </div>
                                <p>Content creators and influencers seeking deeper audience engagement and monetization tools</p>
                            </div>
                        </div>
                    </div>

                    <div class="competitive-landscape">
                        <h3>Competitive Landscape Analysis</h3>
                        <div class="competitor-analysis">
                            <div class="competitor-category">
                                <h4>Traditional Loyalty Platforms</h4>
                                <div class="competitors">
                                    <div class="competitor">
                                        <h5>Salesforce Marketing Cloud</h5>
                                        <p><strong>Strengths:</strong> Enterprise integration, comprehensive CRM</p>
                                        <p><strong>Weaknesses:</strong> Lacks gamification, limited IRL integration, complex setup</p>
                                        <p><strong>Market Position:</strong> $13B revenue, high market share but legacy approach</p>
                                    </div>
                                    
                                    <div class="competitor">
                                        <h5>HubSpot</h5>
                                        <p><strong>Strengths:</strong> User-friendly interface, integrated marketing tools</p>
                                        <p><strong>Weaknesses:</strong> Limited advanced analytics, no blockchain integration</p>
                                        <p><strong>Market Position:</strong> $1.7B revenue, growing SMB market share</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="competitor-category">
                                <h4>Blockchain-Based Engagement</h4>
                                <div class="competitors">
                                    <div class="competitor">
                                        <h5>Rally (Creator Coins)</h5>
                                        <p><strong>Strengths:</strong> Established creator network, token experience</p>
                                        <p><strong>Weaknesses:</strong> Limited enterprise features, creator-only focus</p>
                                        <p><strong>Market Position:</strong> Early stage, niche creator market</p>
                                    </div>
                                    
                                    <div class="competitor">
                                        <h5>Chiliz (Sports Fan Tokens)</h5>
                                        <p><strong>Strengths:</strong> Sports industry partnerships, proven model</p>
                                        <p><strong>Weaknesses:</strong> Sports-specific, limited cross-industry application</p>
                                        <p><strong>Market Position:</strong> $1B+ token valuation, niche market leader</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="market-opportunity">
                        <h3>Market Opportunity Assessment</h3>
                        <div class="opportunity-factors">
                            <div class="opportunity-driver">
                                <h4>Market Drivers</h4>
                                <ul>
                                    <li>Declining effectiveness of traditional advertising (banner blindness, ad blockers)</li>
                                    <li>Increasing consumer demand for authentic brand relationships</li>
                                    <li>Growing acceptance of blockchain technology and digital assets</li>
                                    <li>Post-pandemic shift toward hybrid online/offline engagement models</li>
                                    <li>Regulatory push for data transparency and user consent</li>
                                </ul>
                            </div>
                            
                            <div class="opportunity-timing">
                                <h4>Market Timing</h4>
                                <ul>
                                    <li>Maturation of blockchain infrastructure reducing technical barriers</li>
                                    <li>Enterprise adoption of Web3 technologies accelerating</li>
                                    <li>Consumer familiarity with gamified experiences increasing</li>
                                    <li>Data privacy regulations creating opportunities for opt-in models</li>
                                    <li>Economic pressures driving demand for ROI-focused marketing solutions</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-competitive-advantage" class="whitepaper-section">
                <h2>8. Competitive Advantage</h2>
                <div class="competitive-moats">
                    <div class="moat-overview">
                        <h3>Sustainable Competitive Moats</h3>
                        <p>Skylark's competitive advantages are built on fundamental platform design principles that create compounding value and defensibility over time.</p>
                    </div>

                    <div class="advantage-categories">
                        <div class="advantage-category">
                            <h4>1. Data Network Effects</h4>
                            <div class="advantage-details">
                                <p><strong>Mechanism:</strong> As more communities join the platform, the collective data insights become more valuable, attracting additional communities and creating a self-reinforcing cycle.</p>
                                
                                <div class="network-benefits">
                                    <h5>Compounding Value Creation:</h5>
                                    <ul>
                                        <li>Cross-community benchmarking and best practice sharing</li>
                                        <li>Improved machine learning model accuracy with larger datasets</li>
                                        <li>Enhanced predictive capabilities for engagement optimization</li>
                                        <li>Industry-specific insights that improve with community diversity</li>
                                    </ul>
                                </div>
                                
                                <p><strong>Defensibility:</strong> New entrants cannot replicate the depth and breadth of community data without years of platform adoption and engagement.</p>
                            </div>
                        </div>

                        <div class="advantage-category">
                            <h4>2. Hybrid Online-Offline Integration</h4>
                            <div class="advantage-details">
                                <p><strong>Unique Positioning:</strong> Skylark is the only platform that seamlessly bridges digital engagement with real-world community building through verified location-based activities.</p>
                                
                                <div class="integration-advantages">
                                    <h5>Technical Differentiation:</h5>
                                    <ul>
                                        <li>Proprietary geo-verification technology for IRL quest completion</li>
                                        <li>Cross-platform data correlation between online and offline behaviors</li>
                                        <li>Physical-digital reward redemption infrastructure</li>
                                        <li>Local community discovery and connection algorithms</li>
                                    </ul>
                                </div>
                                
                                <p><strong>Market Barrier:</strong> Competitors focused solely on digital or physical engagement cannot easily replicate the integrated experience without fundamental platform redesign.</p>
                            </div>
                        </div>

                        <div class="advantage-category">
                            <h4>3. Blockchain-Native Economics</h4>
                            <div class="advantage-details">
                                <p><strong>First-Mover Advantage:</strong> Purpose-built token economics that align all stakeholder incentives while maintaining regulatory compliance and user accessibility.</p>
                                
                                <div class="blockchain-benefits">
                                    <h5>Economic Innovation:</h5>
                                    <ul>
                                        <li>Utility-linked token value that grows with platform usage</li>
                                        <li>Transparent reward distribution mechanisms</li>
                                        <li>Community governance that increases stakeholder investment</li>
                                        <li>Cross-platform token utility and interoperability</li>
                                    </ul>
                                </div>
                                
                                <p><strong>Switching Costs:</strong> Token holders have economic incentives to remain within the ecosystem, while communities benefit from network effects of token-enabled features.</p>
                            </div>
                        </div>

                        <div class="advantage-category">
                            <h4>4. Platform Ecosystem Approach</h4>
                            <div class="advantage-details">
                                <p><strong>Multi-Sided Market:</strong> Creates value for communities, participants, creators, and sponsors simultaneously, making the platform increasingly valuable to all parties.</p>
                                
                                <div class="ecosystem-dynamics">
                                    <h5>Stakeholder Value Creation:</h5>
                                    <ul>
                                        <li>Communities gain insights and engagement tools</li>
                                        <li>Participants earn rewards and build connections</li>
                                        <li>Creators monetize content and expertise</li>
                                        <li>Sponsors access engaged, verified audiences</li>
                                    </ul>
                                </div>
                                
                                <p><strong>Platform Stickiness:</strong> Each stakeholder group's success depends on the others' participation, creating strong retention and growth dynamics.</p>
                            </div>
                        </div>
                    </div>

                    <div class="differentiation-matrix">
                        <h3>Key Differentiation Matrix</h3>
                        <div class="differentiation-comparison">
                            <div class="comparison-header">
                                <div class="feature">Feature</div>
                                <div class="skylark">Skylark</div>
                                <div class="traditional">Traditional Platforms</div>
                                <div class="blockchain">Blockchain Platforms</div>
                            </div>
                            
                            <div class="comparison-row">
                                <div class="feature">IRL Integration</div>
                                <div class="skylark">✅ Native geo-verification</div>
                                <div class="traditional">❌ Digital only</div>
                                <div class="blockchain">❌ Limited/no IRL features</div>
                            </div>
                            
                            <div class="comparison-row">
                                <div class="feature">Token Utility</div>
                                <div class="skylark">✅ Multi-utility ecosystem token</div>
                                <div class="traditional">❌ No blockchain integration</div>
                                <div class="blockchain">⚠️ Limited utility scope</div>
                            </div>
                            
                            <div class="comparison-row">
                                <div class="feature">Data Monetization</div>
                                <div class="skylark">✅ Opt-in sharing with rewards</div>
                                <div class="traditional">⚠️ Platform-owned data</div>
                                <div class="blockchain">❌ Limited data focus</div>
                            </div>
                            
                            <div class="comparison-row">
                                <div class="feature">Enterprise Features</div>
                                <div class="skylark">✅ Full SaaS capabilities</div>
                                <div class="traditional">✅ Mature enterprise tools</div>
                                <div class="blockchain">❌ Limited enterprise focus</div>
                            </div>
                            
                            <div class="comparison-row">
                                <div class="feature">Community Ownership</div>
                                <div class="skylark">✅ Token-based governance</div>
                                <div class="traditional">❌ Platform-controlled</div>
                                <div class="blockchain">⚠️ Limited governance scope</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-roadmap" class="whitepaper-section">
                <h2>9. Development Roadmap</h2>
                <div class="roadmap-timeline">
                    <div class="roadmap-intro">
                        <h3>Strategic Development Phases</h3>
                        <p>Skylark's roadmap is structured around progressive value delivery, with each phase building upon previous achievements while expanding platform capabilities and market reach.</p>
                    </div>

                    <div class="roadmap-phases">
                        <div class="phase">
                            <div class="phase-header">
                                <div class="phase-number">Phase 1</div>
                                <div class="phase-timeline">Q1-Q2 2024</div>
                                <div class="phase-status">✅ Completed</div>
                            </div>
                            <div class="phase-content">
                                <h4>Foundation & MVP Launch</h4>
                                <div class="phase-objectives">
                                    <h5>Key Achievements:</h5>
                                    <ul>
                                        <li>✅ Core platform development and testing</li>
                                        <li>✅ Basic quest creation and management tools</li>
                                        <li>✅ Initial community onboarding (20+ communities)</li>
                                        <li>✅ MVP analytics dashboard</li>
                                        <li>✅ $NOVA token smart contract deployment</li>
                                        <li>✅ 750+ user sign-ups and 100+ activations</li>
                                    </ul>
                                </div>
                                <div class="phase-metrics">
                                    <div class="metric">
                                        <span class="metric-label">Communities Onboarded:</span>
                                        <span class="metric-value">20+</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Total Users:</span>
                                        <span class="metric-value">750+</span>
                                    </div>
                                    <div class="metric">
                                        <span class="metric-label">Activations Completed:</span>
                                        <span class="metric-value">100+</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="phase">
                            <div class="phase-header">
                                <div class="phase-number">Phase 2</div>
                                <div class="phase-timeline">Q3-Q4 2024</div>
                                <div class="phase-status">🔄 In Progress</div>
                            </div>
                            <div class="phase-content">
                                <h4>Feature Enhancement & Scale</h4>
                                <div class="phase-objectives">
                                    <h5>Current Development:</h5>
                                    <ul>
                                        <li>🔄 Advanced analytics and reporting suite</li>
                                        <li>🔄 Mobile application (iOS and Android)</li>
                                        <li>🔄 Enhanced IRL verification systems</li>
                                        <li>📅 API development for third-party integrations</li>
                                        <li>📅 Creator marketplace launch</li>
                                        <li>📅 Token staking and governance features</li>
                                    </ul>
                                </div>
                                <div class="phase-targets">
                                    <h5>Q4 2024 Targets:</h5>
                                    <div class="target-metrics">
                                        <div class="metric">
                                            <span class="metric-label">Communities:</span>
                                            <span class="metric-value">100+</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Monthly Active Users:</span>
                                            <span class="metric-value">10k+</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Revenue Run Rate:</span>
                                            <span class="metric-value">$500k ARR</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="phase">
                            <div class="phase-header">
                                <div class="phase-number">Phase 3</div>
                                <div class="phase-timeline">Q1-Q2 2025</div>
                                <div class="phase-status">📅 Planned</div>
                            </div>
                            <div class="phase-content">
                                <h4>Enterprise Expansion & Partnerships</h4>
                                <div class="phase-objectives">
                                    <h5>Strategic Initiatives:</h5>
                                    <ul>
                                        <li>Enterprise SaaS platform with white-label options</li>
                                        <li>Strategic partnerships with major brands and agencies</li>
                                        <li>Data monetization marketplace launch</li>
                                        <li>Advanced AI-powered community insights</li>
                                        <li>Cross-chain token compatibility</li>
                                        <li>International market expansion (Europe, Asia)</li>
                                    </ul>
                                </div>
                                <div class="phase-targets">
                                    <h5>Key Performance Indicators:</h5>
                                    <div class="target-metrics">
                                        <div class="metric">
                                            <span class="metric-label">Enterprise Clients:</span>
                                            <span class="metric-value">50+</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Revenue:</span>
                                            <span class="metric-value">$5M ARR</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Token Holders:</span>
                                            <span class="metric-value">100k+</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="phase">
                            <div class="phase-header">
                                <div class="phase-number">Phase 4</div>
                                <div class="phase-timeline">Q3-Q4 2025</div>
                                <div class="phase-status">🔮 Future</div>
                            </div>
                            <div class="phase-content">
                                <h4>Ecosystem Maturation & Innovation</h4>
                                <div class="phase-objectives">
                                    <h5>Advanced Features:</h5>
                                    <ul>
                                        <li>AI-powered quest generation and optimization</li>
                                        <li>Virtual and augmented reality integration</li>
                                        <li>Advanced predictive analytics and forecasting</li>
                                        <li>Decentralized autonomous organization (DAO) governance</li>
                                        <li>Metaverse and virtual world integrations</li>
                                        <li>Next-generation privacy and security features</li>
                                    </ul>
                                </div>
                                <div class="phase-vision">
                                    <h5>Long-term Vision:</h5>
                                    <p>Establish Skylark as the definitive platform for community engagement, with a mature ecosystem of creators, communities, and enterprise clients generating sustainable value through innovative engagement mechanisms.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="technological-roadmap">
                        <h3>Technical Development Timeline</h3>
                        <div class="tech-timeline">
                            <div class="tech-milestone">
                                <div class="milestone-date">Q4 2024</div>
                                <div class="milestone-content">
                                    <h4>Platform Optimization</h4>
                                    <ul>
                                        <li>Performance optimization for 100k+ concurrent users</li>
                                        <li>Advanced caching and CDN implementation</li>
                                        <li>Enhanced security audits and compliance</li>
                                    </ul>
                                </div>
                            </div>
                            
                            <div class="tech-milestone">
                                <div class="milestone-date">Q1 2025</div>
                                <div class="milestone-content">
                                    <h4>AI & Machine Learning</h4>
                                    <ul>
                                        <li>Recommendation engine for quest optimization</li>
                                        <li>Predictive analytics for engagement forecasting</li>
                                        <li>Natural language processing for content analysis</li>
                                    </ul>
                                </div>
                            </div>
                            
                            <div class="tech-milestone">
                                <div class="milestone-date">Q2 2025</div>
                                <div class="milestone-content">
                                    <h4>Blockchain Innovation</h4>
                                    <ul>
                                        <li>Layer 2 scaling solutions implementation</li>
                                        <li>Cross-chain bridge development</li>
                                        <li>Advanced smart contract features</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-team" class="whitepaper-section">
                <h2>10. Team & Governance</h2>
                <div class="team-overview">
                    <div class="leadership-intro">
                        <h3>Founding Team & Leadership</h3>
                        <p>Skylark is built by a diverse team of experienced professionals combining expertise in blockchain technology, community building, data analytics, and enterprise software development.</p>
                    </div>

                    <div class="team-structure">
                        <h3>Core Team Expertise Areas:</h3>
                        
                        <div class="expertise-areas">
                            <div class="expertise-area">
                                <h4>Blockchain & Tokenomics</h4>
                                <div class="expertise-details">
                                    <p><strong>Combined Experience:</strong> 15+ years in blockchain development, DeFi protocols, and token economics design</p>
                                    <ul>
                                        <li>Smart contract architecture and security</li>
                                        <li>Token utility design and distribution mechanisms</li>
                                        <li>Cross-chain integration and scalability solutions</li>
                                        <li>Regulatory compliance and legal framework navigation</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="expertise-area">
                                <h4>Community Engagement & Growth</h4>
                                <div class="expertise-details">
                                    <p><strong>Combined Experience:</strong> 20+ years building and scaling online communities across various industries</p>
                                    <ul>
                                        <li>Community psychology and engagement optimization</li>
                                        <li>Gamification design and behavioral economics</li>
                                        <li>Influencer and creator ecosystem development</li>
                                        <li>Brand partnership and collaboration strategies</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="expertise-area">
                                <h4>Data Science & Analytics</h4>
                                <div class="expertise-details">
                                    <p><strong>Combined Experience:</strong> 25+ years in data analytics, machine learning, and business intelligence</p>
                                    <ul>
                                        <li>Large-scale data processing and analysis</li>
                                        <li>Machine learning model development and deployment</li>
                                        <li>Privacy-preserving analytics and data monetization</li>
                                        <li>Real-time analytics and predictive modeling</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="expertise-area">
                                <h4>Enterprise Software & Product</h4>
                                <div class="expertise-details">
                                    <p><strong>Combined Experience:</strong> 30+ years developing and scaling enterprise software platforms</p>
                                    <ul>
                                        <li>SaaS platform architecture and scalability</li>
                                        <li>Enterprise sales and customer success</li>
                                        <li>Product management and user experience design</li>
                                        <li>Technical infrastructure and security</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="advisory-board">
                        <h3>Strategic Advisory Board</h3>
                        <div class="advisor-categories">
                            <div class="advisor-category">
                                <h4>Industry Experts</h4>
                                <ul>
                                    <li>Former executives from major social media platforms</li>
                                    <li>Community building thought leaders and practitioners</li>
                                    <li>Digital marketing and engagement strategy experts</li>
                                    <li>Web3 and blockchain technology pioneers</li>
                                </ul>
                            </div>
                            
                            <div class="advisor-category">
                                <h4>Business Development</h4>
                                <ul>
                                    <li>Enterprise software sales veterans</li>
                                    <li>Strategic partnership and business development leaders</li>
                                    <li>Venture capital and growth equity investors</li>
                                    <li>Legal and regulatory compliance specialists</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="governance-framework">
                        <h3>Governance Structure</h3>
                        <div class="governance-details">
                            <div class="governance-layer">
                                <h4>Foundation Layer</h4>
                                <div class="layer-description">
                                    <p><strong>Skylark Foundation:</strong> Non-profit entity responsible for protocol development, ecosystem growth, and community treasury management</p>
                                    <div class="layer-responsibilities">
                                        <h5>Key Responsibilities:</h5>
                                        <ul>
                                            <li>Platform development roadmap oversight</li>
                                            <li>Community treasury allocation and management</li>
                                            <li>Ecosystem partnership development</li>
                                            <li>Open-source protocol maintenance</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div class="governance-layer">
                                <h4>Community Governance</h4>
                                <div class="layer-description">
                                    <p><strong>Token-Based Voting:</strong> $NOVA holders participate in platform governance through a transparent, on-chain voting mechanism</p>
                                    <div class="voting-mechanisms">
                                        <h5>Governance Scope:</h5>
                                        <ul>
                                            <li>Feature development prioritization</li>
                                            <li>Platform fee structure modifications</li>
                                            <li>Community treasury fund allocation</li>
                                            <li>Strategic partnership approvals</li>
                                            <li>Protocol upgrade proposals</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div class="governance-layer">
                                <h4>Technical Governance</h4>
                                <div class="layer-description">
                                    <p><strong>Developer Community:</strong> Open-source development with community contributions and technical improvement proposals</p>
                                    <div class="technical-processes">
                                        <h5>Development Process:</h5>
                                        <ul>
                                            <li>Public GitHub repository with contribution guidelines</li>
                                            <li>Technical improvement proposal (TIP) system</li>
                                            <li>Code review and security audit requirements</li>
                                            <li>Community developer grant program</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="compensation-structure">
                        <h3>Team Compensation & Alignment</h3>
                        <div class="compensation-details">
                            <div class="compensation-principle">
                                <h4>Long-term Alignment Principles</h4>
                                <p>Team compensation is structured to ensure long-term commitment and alignment with platform success through extended vesting schedules and performance-based incentives.</p>
                            </div>
                            
                            <div class="vesting-schedule">
                                <h4>Token Vesting Structure</h4>
                                <div class="vesting-details">
                                    <div class="vesting-tier">
                                        <h5>Founding Team (4-year vesting, 1-year cliff)</h5>
                                        <ul>
                                            <li>25% of allocation vests after first year</li>
                                            <li>Remaining 75% vests monthly over following 36 months</li>
                                            <li>Performance milestones may accelerate vesting</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="vesting-tier">
                                        <h5>Advisory Board (2-year vesting, 6-month cliff)</h5>
                                        <ul>
                                            <li>25% of allocation vests after six months</li>
                                            <li>Remaining 75% vests monthly over following 18 months</li>
                                            <li>Continued involvement requirements</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-risk-analysis" class="whitepaper-section">
                <h2>11. Risk Analysis</h2>
                <div class="risk-assessment">
                    <div class="risk-intro">
                        <h3>Comprehensive Risk Framework</h3>
                        <p>Skylark acknowledges and actively manages various risks inherent in building an innovative platform at the intersection of community engagement, blockchain technology, and data analytics.</p>
                    </div>

                    <div class="risk-categories">
                        <div class="risk-category">
                            <h4>Technical & Platform Risks</h4>
                            <div class="risk-items">
                                <div class="risk-item">
                                    <h5>🔴 High Impact: Smart Contract Vulnerabilities</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Security vulnerabilities in smart contracts could lead to token loss or platform compromise</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Multiple independent security audits before deployment</li>
                                            <li>Formal verification of critical contract functions</li>
                                            <li>Bug bounty program with security researchers</li>
                                            <li>Gradual rollout with limited initial token pools</li>
                                            <li>Multi-signature wallets and time-locked upgrades</li>
                                        </ul>
                                        <p><strong>Contingency Plans:</strong> Emergency pause functions, insurance coverage, and rapid response protocols</p>
                                    </div>
                                </div>

                                <div class="risk-item">
                                    <h5>🟡 Medium Impact: Platform Scalability Challenges</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Rapid user growth could overwhelm platform infrastructure</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Horizontal scaling architecture design</li>
                                            <li>Load testing and performance optimization</li>
                                            <li>CDN and caching layer implementation</li>
                                            <li>Gradual user onboarding and capacity planning</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="risk-category">
                            <h4>Market & Competitive Risks</h4>
                            <div class="risk-items">
                                <div class="risk-item">
                                    <h5>🔴 High Impact: Major Platform Competition</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Large technology companies (Meta, Google, etc.) could launch competing engagement platforms</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Building strong network effects and switching costs</li>
                                            <li>Focus on unique value propositions (IRL integration, blockchain-native features)</li>
                                            <li>Rapid innovation and feature development</li>
                                            <li>Deep community relationships and loyalty</li>
                                            <li>Patent protection for key innovations</li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="risk-item">
                                    <h5>🟡 Medium Impact: Market Adoption Slower Than Expected</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Enterprise and community adoption of blockchain-based engagement tools may lag projections</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Traditional SaaS offering alongside blockchain features</li>
                                            <li>Gradual education and onboarding programs</li>
                                            <li>Partnership with established players for market validation</li>
                                            <li>Flexible pricing and pilot program options</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="risk-category">
                            <h4>Regulatory & Compliance Risks</h4>
                            <div class="risk-items">
                                <div class="risk-item">
                                    <h5>🔴 High Impact: Token Regulatory Classification</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Regulatory authorities could classify $NOVA as a security, limiting distribution and utility</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Legal consultation and compliance framework development</li>
                                            <li>Utility-focused token design with clear use cases</li>
                                            <li>Proactive engagement with regulatory authorities</li>
                                            <li>Geographic distribution strategy based on regulatory clarity</li>
                                            <li>Alternative token models prepared if needed</li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="risk-item">
                                    <h5>🟡 Medium Impact: Data Privacy Regulation Changes</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Evolving data privacy laws could limit data collection and monetization capabilities</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Privacy-by-design architecture implementation</li>
                                            <li>Opt-in data sharing with clear user benefits</li>
                                            <li>Zero-knowledge proof integration for privacy preservation</li>
                                            <li>Regular compliance audits and legal review</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="risk-category">
                            <h4>Business & Financial Risks</h4>
                            <div class="risk-items">
                                <div class="risk-item">
                                    <h5>🟡 Medium Impact: Token Price Volatility</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Cryptocurrency market volatility could affect platform adoption and user retention</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Diversified revenue streams beyond token appreciation</li>
                                            <li>Stablecoin integration for price-sensitive features</li>
                                            <li>Treasury management and risk hedging strategies</li>
                                            <li>Focus on utility value rather than speculative trading</li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="risk-item">
                                    <h5>🟢 Low Impact: Key Personnel Departure</h5>
                                    <div class="risk-details">
                                        <p><strong>Risk:</strong> Loss of key team members could disrupt development and growth</p>
                                        <p><strong>Mitigation Strategies:</strong></p>
                                        <ul>
                                            <li>Comprehensive documentation and knowledge transfer</li>
                                            <li>Competitive compensation and equity retention</li>
                                            <li>Succession planning and cross-training programs</li>
                                            <li>Strong company culture and mission alignment</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="risk-monitoring">
                        <h3>Risk Monitoring & Response Framework</h3>
                        <div class="monitoring-framework">
                            <div class="monitoring-component">
                                <h4>Continuous Risk Assessment</h4>
                                <ul>
                                    <li>Monthly risk review meetings with leadership team</li>
                                    <li>Quarterly risk assessment with advisory board</li>
                                    <li>Real-time monitoring of technical and security metrics</li>
                                    <li>Regular legal and regulatory environment scanning</li>
                                </ul>
                            </div>
                            
                            <div class="monitoring-component">
                                <h4>Incident Response Protocols</h4>
                                <ul>
                                    <li>24/7 security monitoring and alert systems</li>
                                    <li>Defined escalation procedures for different risk levels</li>
                                    <li>Communication plans for community and stakeholders</li>
                                    <li>Recovery and business continuity procedures</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="wp-conclusion" class="whitepaper-section">
                <h2>12. Conclusion</h2>
                <div class="conclusion-content">
                    <div class="vision-statement">
                        <h3>Realizing the Future of Community Engagement</h3>
                        <p class="vision-intro">Skylark represents more than a platform—it embodies a fundamental shift toward authentic, sustainable community building that benefits all participants in the ecosystem.</p>
                    </div>

                    <div class="key-takeaways">
                        <h3>Key Value Propositions Recap</h3>
                        <div class="takeaway-grid">
                            <div class="takeaway-item">
                                <h4>🌍 Bridging Digital and Physical</h4>
                                <p>Skylark uniquely connects online engagement with real-world community building, creating meaningful relationships that extend beyond digital interactions.</p>
                            </div>
                            
                            <div class="takeaway-item">
                                <h4>💡 Data-Driven Insights</h4>
                                <p>Communities gain unprecedented understanding of their members through opt-in data sharing, enabling more effective and personalized engagement strategies.</p>
                            </div>
                            
                            <div class="takeaway-item">
                                <h4>🪙 Aligned Economic Incentives</h4>
                                <p>The $NOVA token ecosystem ensures all participants—communities, creators, sponsors, and members—benefit from platform growth and engagement.</p>
                            </div>
                            
                            <div class="takeaway-item">
                                <h4>🚀 Scalable Platform Architecture</h4>
                                <p>Built for enterprise scale while maintaining the flexibility and innovation that smaller communities need to thrive.</p>
                            </div>
                        </div>
                    </div>

                    <div class="market-timing">
                        <h3>Market Timing & Opportunity</h3>
                        <div class="timing-analysis">
                            <p>The convergence of several market trends creates an unprecedented opportunity for Skylark's approach:</p>
                            <ul>
                                <li><strong>Enterprise Web3 Adoption:</strong> Organizations are increasingly comfortable with blockchain technology and seeking practical applications</li>
                                <li><strong>Community-Centric Marketing:</strong> Brands recognize the limitations of traditional advertising and seek authentic community relationships</li>
                                <li><strong>Data Privacy Awareness:</strong> Consumers demand transparency and value in exchange for their data, favoring opt-in models</li>
                                <li><strong>Hybrid Engagement Models:</strong> The post-pandemic world values both digital convenience and real-world connections</li>
                            </ul>
                        </div>
                    </div>

                    <div class="competitive-position">
                        <h3>Sustainable Competitive Advantage</h3>
                        <div class="advantage-summary">
                            <p>Skylark's competitive moats strengthen over time through:</p>
                            <div class="moat-items">
                                <div class="moat-item">
                                    <h4>Network Effects</h4>
                                    <p>Each new community makes the platform more valuable for existing participants</p>
                                </div>
                                <div class="moat-item">
                                    <h4>Data Accumulation</h4>
                                    <p>Growing datasets improve insights and create barriers to competitive replication</p>
                                </div>
                                <div class="moat-item">
                                    <h4>Ecosystem Lock-in</h4>
                                    <p>Token holders and active communities have increasing switching costs</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="growth-trajectory">
                        <h3>Path to Market Leadership</h3>
                        <div class="trajectory-milestones">
                            <div class="milestone">
                                <div class="milestone-timeframe">2024-2025</div>
                                <div class="milestone-goal">Establish market presence with 100+ enterprise clients and $5M ARR</div>
                            </div>
                            <div class="milestone">
                                <div class="milestone-timeframe">2025-2027</div>
                                <div class="milestone-goal">Achieve market leadership with $50M+ ARR and international expansion</div>
                            </div>
                            <div class="milestone">
                                <div class="milestone-timeframe">2027+</div>
                                <div class="milestone-goal">Define industry standards for community engagement and data monetization</div>
                            </div>
                        </div>
                    </div>

                    <div class="call-to-action">
                        <h3>Join the Skylark Ecosystem</h3>
                        <div class="cta-content">
                            <p>Skylark is building the future of community engagement, and we invite stakeholders across the ecosystem to participate in this transformation:</p>
                            
                            <div class="stakeholder-invitations">
                                <div class="stakeholder-cta">
                                    <h4>For Communities & Brands</h4>
                                    <p>Transform your engagement strategy with data-driven insights and authentic relationship building. Early adopters benefit from favorable pricing and direct input on platform development.</p>
                                </div>
                                
                                <div class="stakeholder-cta">
                                    <h4>For Investors</h4>
                                    <p>Participate in the $25B data monetization opportunity through a platform designed for sustainable growth and market leadership.</p>
                                </div>
                                
                                <div class="stakeholder-cta">
                                    <h4>For Developers & Creators</h4>
                                    <p>Build on Skylark's open platform and earn rewards for contributions to the ecosystem's growth and innovation.</p>
                                </div>
                                
                                <div class="stakeholder-cta">
                                    <h4>For Community Members</h4>
                                    <p>Discover communities aligned with your interests and earn meaningful rewards for your participation and contributions.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="final-statement">
                        <div class="statement-box">
                            <p><strong>Skylark is more than a platform—it's a movement toward authentic, sustainable, and mutually beneficial community engagement. Join us in transforming how communities connect, grow, and create value together.</strong></p>
                        </div>
                    </div>

                    <div class="contact-information">
                        <h3>Connect with Skylark</h3>
                        <div class="contact-grid">
                            <div class="contact-item">
                                <h4>Platform Access</h4>
                                <p>Visit our platform to explore features and start your community journey</p>
                            </div>
                            <div class="contact-item">
                                <h4>Partnership Inquiries</h4>
                                <p>Contact our business development team for enterprise solutions and strategic partnerships</p>
                            </div>
                            <div class="contact-item">
                                <h4>Developer Community</h4>
                                <p>Join our GitHub repository and Discord community for technical discussions and contributions</p>
                            </div>
                            <div class="contact-item">
                                <h4>Token Information</h4>
                                <p>Learn more about $NOVA token utility, distribution, and participation opportunities</p>
                            </div>
                        </div>
                    </div>

                    <div class="whitepaper-footer">
                        <div class="footer-meta">
                            <p><strong>Skylark Platform Whitepaper v1.0</strong></p>
                            <p>Published: September 2024</p>
                            <p>© 2024 Skylark Foundation. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </section>
        </section>
        `;
        
        contentWrapper.insertAdjacentHTML('beforeend', remainingSectionsHTML);
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link, .nav-sublink');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const sectionId = href.substring(1);
                    this.showSection(sectionId);
                    this.updateActiveNav(link);
                }
            });
        });

        // Handle CTA button navigation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('cta-button')) {
                const href = e.target.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const sectionId = href.substring(1);
                    this.showSection(sectionId);
                    this.updateActiveNavById(sectionId);
                }
            }
        });
    }

    showSection(sectionId) {
        // Hide all sections
        const sections = document.querySelectorAll('.content-section');
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            
            // Scroll to top of content
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.scrollTop = 0;
            }
            
            // Update page title
            this.updatePageTitle(sectionId);
            
            // Update URL hash
            window.history.pushState({}, '', `#${sectionId}`);
        }
    }

    updateActiveNav(clickedLink) {
        // Remove active class from all nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to clicked link
        if (clickedLink.classList.contains('nav-link')) {
            clickedLink.classList.add('active');
        } else {
            // If it's a sublink, find parent nav-link
            const parentSection = clickedLink.closest('.nav-section');
            if (parentSection) {
                const parentLink = parentSection.querySelector('.nav-link');
                if (parentLink) {
                    parentLink.classList.add('active');
                }
            }
        }
    }

    updateActiveNavById(sectionId) {
        const targetLink = document.querySelector(`a[href="#${sectionId}"]`);
        if (targetLink) {
            this.updateActiveNav(targetLink);
        }
    }

    updatePageTitle(sectionId) {
        const titles = {
            'welcome': 'Welcome - Skylark Documentation',
            'getting-started': 'Getting Started - Skylark Documentation',
            'how-skylark-works': 'How Skylark Works - Skylark Documentation',
            'platform-economics': 'Platform Economics - Skylark Documentation',
            'referral-program': 'Referral Program - Skylark Documentation',
            'why-choose-skylark': 'Why Choose Skylark - Skylark Documentation',
            'key-differentiation': 'Key Differentiation - Skylark Documentation',
            'overview': 'Overview - Skylark Documentation',
            'why-start-community': 'Why Start a Community - Skylark Documentation',
            'step-by-step': 'Step by Step - Skylark Documentation',
            'detailed-how-it-works': 'Detailed How it Works - Skylark Documentation',
            'tokenomics': 'Tokenomics - Skylark Documentation',
            'refer-and-earn': 'Refer and Earn - Skylark Documentation',
            'partnership-ecosystem': 'Partnership Ecosystem - Skylark Documentation',
            'skylark-ecosystem': 'Skylark Ecosystem - Skylark Documentation',
            'other-products': 'Other Products - Skylark Documentation',
            'whitepaper': 'Whitepaper - Skylark Documentation'
        };
        
        document.title = titles[sectionId] || 'Skylark Documentation';
    }

    setupMobileMenu() {
        // Create mobile menu toggle button
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '☰';
        mobileToggle.style.cssText = `
            display: none;
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1000;
            background: #4c51bf;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 6px;
            font-size: 18px;
            cursor: pointer;
        `;

        document.body.appendChild(mobileToggle);

        // Toggle sidebar on mobile
        mobileToggle.addEventListener('click', () => {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            const sidebar = document.querySelector('.sidebar');
            const isClickInsideSidebar = sidebar.contains(e.target);
            const isClickOnToggle = mobileToggle.contains(e.target);
            
            if (!isClickInsideSidebar && !isClickOnToggle && window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });

        // Show/hide mobile toggle based on screen size
        const checkScreenSize = () => {
            if (window.innerWidth <= 768) {
                mobileToggle.style.display = 'block';
            } else {
                mobileToggle.style.display = 'none';
                document.querySelector('.sidebar').classList.remove('open');
            }
        };

        window.addEventListener('resize', checkScreenSize);
        checkScreenSize(); // Initial check
    }

    setupSearch() {
        // Create search box
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <input type="text" placeholder="Search documentation..." class="search-input">
            <div class="search-results"></div>
        `;
        searchContainer.style.cssText = `
            padding: 20px;
            border-bottom: 1px solid #e1e4e8;
            position: relative;
        `;

        const sidebarContent = document.querySelector('.sidebar-content');
        sidebarContent.insertBefore(searchContainer, sidebarContent.firstChild);

        const searchInput = searchContainer.querySelector('.search-input');
        const searchResults = searchContainer.querySelector('.search-results');

        // Style search input
        searchInput.style.cssText = `
            width: 100%;
            padding: 10px;
            border: 1px solid #e1e4e8;
            border-radius: 6px;
            font-size: 14px;
        `;

        // Style search results
        searchResults.style.cssText = `
            position: absolute;
            top: 100%;
            left: 20px;
            right: 20px;
            background: white;
            border: 1px solid #e1e4e8;
            border-top: none;
            max-height: 200px;
            overflow-y: auto;
            display: none;
            z-index: 1000;
            border-radius: 0 0 6px 6px;
        `;

        // Search functionality
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.performSearch(e.target.value, searchResults);
            }, 300);
        });

        // Hide search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchContainer.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    performSearch(query, resultsContainer) {
        if (query.length < 2) {
            resultsContainer.style.display = 'none';
            return;
        }

        // Wait a bit for sections to be loaded
        setTimeout(() => {
            const sections = document.querySelectorAll('.content-section');
            const results = [];

            sections.forEach(section => {
                const sectionId = section.id;
                const sectionTitle = section.querySelector('h1')?.textContent || sectionId;
                const sectionContent = section.textContent.toLowerCase();
                
                if (sectionContent.includes(query.toLowerCase())) {
                    results.push({
                        id: sectionId,
                        title: sectionTitle,
                        preview: this.getSearchPreview(sectionContent, query)
                    });
                }
            });

            this.displaySearchResults(results, resultsContainer, query);
        }, 100);
    }

    getSearchPreview(content, query) {
        const index = content.toLowerCase().indexOf(query.toLowerCase());
        if (index === -1) return '';
        
        const start = Math.max(0, index - 50);
        const end = Math.min(content.length, index + 50);
        return content.substring(start, end) + '...';
    }

    displaySearchResults(results, container, query) {
        if (results.length === 0) {
            container.innerHTML = '<div style="padding: 15px; color: #666;">No results found</div>';
        } else {
            container.innerHTML = results.map(result => `
                <div class="search-result-item" data-section="${result.id}" style="
                    padding: 15px;
                    border-bottom: 1px solid #f0f0f0;
                    cursor: pointer;
                ">
                    <div style="font-weight: 500; color: #4c51bf; margin-bottom: 5px;">
                        ${result.title}
                    </div>
                    <div style="font-size: 12px; color: #666;">
                        ${result.preview}
                    </div>
                </div>
            `).join('');

            // Add click handlers to search results
            container.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    const sectionId = item.dataset.section;
                    this.showSection(sectionId);
                    this.updateActiveNavById(sectionId);
                    container.style.display = 'none';
                });

                item.addEventListener('mouseenter', () => {
                    item.style.backgroundColor = '#f8f9fa';
                });

                item.addEventListener('mouseleave', () => {
                    item.style.backgroundColor = 'white';
                });
            });
        }
        
        container.style.display = 'block';
    }

    // Handle browser back/forward buttons
    handlePopState() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            this.showSection(hash);
            this.updateActiveNavById(hash);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const gitbook = new SimpleSkylarkGitbook();
    
    // Handle browser navigation
    window.addEventListener('popstate', () => {
        gitbook.handlePopState();
    });
    
    // Handle initial hash in URL
    if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        setTimeout(() => {
            gitbook.showSection(sectionId);
            gitbook.updateActiveNavById(sectionId);
        }, 200);
    }
});