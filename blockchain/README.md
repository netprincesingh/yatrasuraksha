# Yatra Suraksha

Tourism is a vital economic driver for many regions, offering cultural exchange and growth. However, the safety and security of tourists remain a paramount concern. Traditional safety mechanisms are often reactive, fragmented, and struggle with challenges like identity verification, language barriers, and slow coordination during emergencies. When an incident occurs, the lack of a unified platform for tourists to seek help and for authorities to respond can lead to critical delays.

To address these vulnerabilities, we introduce Yatrasuraksha. This project presents a robust digital ecosystem designed to proactively enhance tourist safety, streamline incident response, and build a secure, trusted environment for visitors. Our vision is to leverage modern, proven technologies to create a safety net that protects tourists from the moment they register until their journey safely concludes.

Yatrasuraksha is a comprehensive, technology-driven solution that integrates a secure digital identity platform with a real-time monitoring and incident response system. It moves beyond traditional methods by providing a single, interconnected ecosystem for tourists, tourism departments, and law enforcement agencies.




This project consists of four components React Native based mobile app for tourists, React based web dashboard, express JS server, bloackchain based smart contract.


## Mobile App |

The primary safety tool for the tourist.
#### Secure Login: The tourist accesses the app using their provisioned Digital Tourist ID.

#### SOS Panic Button: A one-touch button to immediately alert authorities of an emergency, automatically transmitting their real-time location and digital ID details.

#### Real-Time Tracking: (With user consent) Allows the central dashboard to track the tourist's location, making it easier to provide assistance.

#### Geo-Fencing Alerts: Automatically notifies tourists via the app if they are about to enter a restricted, unsafe, or prohibited area as defined by authorities.

## Web Dashboard | 

A web-based command center for the Tourism Department and Police.

#### Real-Time Map View: Displays the live location of all tourists (who have opted-in) and active SOS alerts on a dynamic map.

#### Incident Management: When an SOS is triggered, a new incident case is automatically created. Operators can view the tourist's ID, location, and dispatch the nearest response unit.

#### Geo-Fencing Management: Allows operators to dynamically create, update, or remove geo-fenced zones (e.g., "safe zones," "high-risk areas," "restricted areas") and configure the corresponding alerts.


## Server | 

This is the core engine and central nervous system of the entire platform. It operates behind the scenes to connect all other components, manage data, and execute business logic. It consists of:

#### A Secure REST API to handle standard requests (like registration, login, fetching information).

#### Real-time Communication Channels (e.g., WebSockets) to handle instantaneous data like SOS alerts and live location tracking.

### Key Responsibilities:

1. API Gateway: Manages all data requests from the mobile app, web portal, and authority dashboard.

2. Database Management: Securely stores and manages all non-blockchain data, such as user profiles, incident reports, and geo-fence coordinates.

3. Authentication & Security: Handles all user logins, verifies sessions, and ensures all data transmission is encrypted and secure.

4. Blockchain Interface: Acts as the crucial bridge to the Blockchain, handling the logic for creating and, more importantly, verifying the Digital Tourist IDs.

5. Incident & Alert Processing: Receives and processes incoming SOS signals, instantly routing them to the Central Dashboard and logging the event.

6. Notification Engine: Manages and dispatches all push notifications to tourists (like geo-fence alerts) and real-time updates to the authority dashboard.


## Smart Contract | 

It collects necessary (and minimal) documentation, verifies it, and generates a unique, cryptographically secure Digital Tourist ID.

This ID is stored on a Blockchain, ensuring it is decentralized, immutable, and cannot be forged, which is critical for verifying a tourist's identity during emergencies or at checkpoints.