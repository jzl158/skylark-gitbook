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
            'other-products': 'Other Products - Skylark Documentation'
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