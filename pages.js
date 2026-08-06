/* ── PAGE DEFINITIONS ── */
const PAGES = [

  /* ────────────────────────────────────────
     1. LAPTOP & ID CARD
  ──────────────────────────────────────── */
  {
    key: 'laptop',
    title: 'Laptop & ID Card',
    checks: ['laptop_issued', 'laptop_configured', 'idcard_requested', 'idcard_activated'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 1 of 10</div>
        <h1>&#128187; Laptop &amp; ID Card Access</h1>
        <p>Ensure the new joinee receives a fully configured company laptop and an active ID card before their first shift.</p>
      </div>

      <div class="card">
        <h2>&#128187; Laptop Access</h2>
        <p>The NOC team is responsible for ensuring the new employee's laptop is ready and secure on Day 1.</p>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Request Laptop Provisioning</h4><p>Raise a request with the IT team to provision a company laptop for the new joinee.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Software Configuration</h4><p>Ensure all required software is pre-installed: VPN client, monitoring tools, browser, Office 365, and security agents.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Security Settings</h4><p>Confirm disk encryption (BitLocker), endpoint protection, and company security policies are applied.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Handover to Employee</h4><p>Hand over the laptop on Day 1 with login credentials and a quick walkthrough of key shortcuts.</p></div></div>
        </div>
        <div class="alert alert-info">&#128161; Raise the laptop request at least <strong>3 business days</strong> before the employee's start date.</div>
      </div>

      <div class="card">
        <h2>&#128100; ID Card</h2>
        <p>The ID card grants physical access to the office premises and is required from Day 1.</p>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Submit ID Card Request</h4><p>Submit employee details (name, photo, department, designation) to the Admin / Facilities team.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Activate Access Zones</h4><p>Ensure the card is activated for NOC floor, server room (if applicable), and common areas.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Collect &amp; Issue</h4><p>Collect the printed ID card from Admin and hand it over to the new joinee on Day 1.</p></div></div>
        </div>
        <div class="alert alert-warn">&#9888;&#65039; The ID card must be worn visibly at all times inside the office premises.</div>
      </div>

      <div class="card">
        <h2>&#9989; Day 1 Checklist</h2>
        <ul class="chk-list" id="chk_laptop">
          <li><input type="checkbox" data-key="laptop_issued"><label>Laptop received and powered on</label></li>
          <li><input type="checkbox" data-key="laptop_configured"><label>Software &amp; security settings verified</label></li>
          <li><input type="checkbox" data-key="idcard_requested"><label>ID card request submitted to Admin</label></li>
          <li><input type="checkbox" data-key="idcard_activated"><label>ID card collected and access zones activated</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" disabled>&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('mobile')">Next: Mobile &amp; SIM &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     2. MOBILE & SIM CARD
  ──────────────────────────────────────── */
  {
    key: 'mobile',
    title: 'Mobile & SIM Card',
    checks: ['mobile_acc_requested', 'sim_raised', 'sim_received'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 2 of 10</div>
        <h1>&#128241; Mobile Accessories &amp; SIM Card</h1>
        <p>Request required mobile accessories and raise the SIM card process with Meduri Prasad.</p>
      </div>

      <div class="card">
        <h2>&#128241; Mobile Accessories</h2>
        <p>Raise a request to issue any required mobile accessories to the new joinee.</p>
        <table class="tbl">
          <thead><tr><th>Accessory</th><th>Who to Contact</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Mobile Charger</td><td>IT / Admin Team</td><td><span class="badge badge-amber">Raise Request</span></td></tr>
            <tr><td>Headset / Earphones</td><td>IT / Admin Team</td><td><span class="badge badge-amber">Raise Request</span></td></tr>
            <tr><td>Mobile Phone (if applicable)</td><td>IT / Admin Team</td><td><span class="badge badge-amber">Manager Approval</span></td></tr>
          </tbody>
        </table>
        <div class="alert alert-info" style="margin-top:14px">&#128203; Submit the accessories request through the IT portal or via email to the Admin team with manager approval.</div>
      </div>

      <div class="card">
        <h2>&#128241; SIM Card Process</h2>
        <p>Raise a SIM card request to the designated point of contact for the NOC team.</p>
        <div class="action-grid">
          <div class="action-card">
            <div class="ac-icon">&#128222;</div>
            <h4>Point of Contact</h4>
            <p><strong>Meduri Prasad</strong><br/>Raise the SIM card request directly</p>
          </div>
          <div class="action-card">
            <div class="ac-icon">&#128203;</div>
            <h4>What to Include</h4>
            <p>Employee name, designation, department, manager name &amp; start date</p>
          </div>
          <div class="action-card">
            <div class="ac-icon">&#9200;</div>
            <h4>Lead Time</h4>
            <p>Raise request at least <strong>2 business days</strong> before joining date</p>
          </div>
        </div>
        <div class="steps" style="margin-top:16px">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Raise Request to Meduri Prasad</h4><p>Send an email or raise a ticket mentioning the new joinee's details and required SIM card type (corporate/data).</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Approval &amp; Processing</h4><p>The request will be reviewed and processed by Meduri Prasad. Follow up if no response within 24 hours.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>SIM Handover</h4><p>Collect the activated SIM card and hand it over to the new employee along with usage guidelines.</p></div></div>
        </div>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_mobile">
          <li><input type="checkbox" data-key="mobile_acc_requested"><label>Mobile accessories request raised with IT / Admin</label></li>
          <li><input type="checkbox" data-key="sim_raised"><label>SIM card request raised with Meduri Prasad</label></li>
          <li><input type="checkbox" data-key="sim_received"><label>SIM card received and handed to employee</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('laptop')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('shift')">Next: Shift Schedule &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     3. SHIFT SCHEDULE
  ──────────────────────────────────────── */
  {
    key: 'shift',
    title: 'Shift Schedule',
    checks: ['shift_added', 'shift_communicated', 'schedule_file_shared'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 3 of 10</div>
        <h1>&#128197; Add New Joinee to Shift Schedule</h1>
        <p>The NOC team adds the new employee to the team shift schedule and ensures they are aware of their working hours.</p>
      </div>

      <div class="card">
        <h2>&#128197; Shift Schedule Process</h2>
        <p>NOC operates 24×7 in rotating shifts. The new joinee must be added to the schedule before their first shift.</p>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Identify Available Shift Slot</h4><p>Review the current shift roster to identify the appropriate shift (Morning / Afternoon / Night) for the new joinee based on team requirements.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Update the Shift Schedule File</h4><p>Add the new employee's name and assigned shift to the <strong><a href="https://sap.sharepoint.com/:x:/r/teams/CloudOperations/_layouts/15/Doc.aspx?sourcedoc=%7BB541E80E-33C3-4AAF-A6A9-044642530AAA%7D&file=Cloud%20Ops%20Shift%20schedule%202026.xlsx&action=default&mobileredirect=true&DefaultItemOpen=1">Shift Schedule file</a></strong> maintained by the NOC team.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Communicate to Employee</h4><p>Inform the new joinee of their shift timings, rotation cycle, and any shift-swap procedures.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Share Schedule File</h4><p>Share the updated schedule file with the employee and relevant NOC team members.</p></div></div>
        </div>
      </div>

      <div class="card">
        <h2>&#9719; NOC Shift Overview</h2>
        <table class="tbl">
          <thead><tr><th>Shift</th><th>Timing</th><th>Coverage</th></tr></thead>
          <tbody>
            <tr><td>&#9728;&#65039; Morning</td><td>06:00 AM &ndash; 02:00 PM</td><td>Asia Pacific</td></tr>
            <tr><td>&#127774; Afternoon</td><td>02:00 PM &ndash; 10:00 PM</td><td>EMEA</td></tr>
            <tr><td>&#127761; Night</td><td>10:00 PM &ndash; 06:00 AM</td><td>Americas</td></tr>
          </tbody>
        </table>
        <div class="alert alert-info" style="margin-top:14px">&#128203; Reference File: <strong>Cloud Ops Shift Schedule 2025.xlsx</strong> &mdash; available in the NOC team shared drive.</div>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_shift">
          <li><input type="checkbox" data-key="shift_added"><label>New joinee added to Cloud Ops Shift Schedule 2025.xlsx</label></li>
          <li><input type="checkbox" data-key="shift_communicated"><label>Shift timings communicated to the employee</label></li>
          <li><input type="checkbox" data-key="schedule_file_shared"><label>Updated schedule file shared with the team</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('mobile')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('cab')">Next: CAB Transportation &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     4. CAB TRANSPORTATION
  ──────────────────────────────────────── */
  {
    key: 'cab',
    title: 'CAB Transportation',
    checks: ['cab_mail_sent', 'cab_confirmed', 'route_shared'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 4 of 10</div>
        <h1>&#128665; CAB Transportation</h1>
        <p>The NOC team notifies the transportation team via email to arrange pick-up and drop for the new employee.</p>
      </div>

      <div class="card">
        <h2>&#128231; Send Mail to CAB Transportation Team</h2>
        <p>Raise a transportation request by sending the following details to the CAB / Transport team.</p>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Compose Transportation Request Email</h4><p>Send email to the transport team with all required employee details.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Include Mandatory Information</h4><p>Employee name, residential address, shift timings, joining date, and contact number.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Await Confirmation</h4><p>The transport team will confirm the cab route, vehicle number, and driver details within 1&ndash;2 business days.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Share Route Details with Employee</h4><p>Forward confirmed cab schedule and pickup point to the new joinee before their first day.</p></div></div>
        </div>
      </div>

      <div class="card">
        <h2>&#128203; Email Template</h2>
        <div class="alert alert-info">
          <div>
            <strong>To:</strong> transport@company.com<br/>
            <strong>Subject:</strong> CAB Request &ndash; New Joinee [Employee Name] &ndash; [Start Date]<br/><br/>
            Hi Team,<br/><br/>
            Please arrange cab transportation for our new NOC team member:<br/>
            &bull; <strong>Name:</strong> [Full Name]<br/>
            &bull; <strong>Shift:</strong> [Shift Timing]<br/>
            &bull; <strong>Joining Date:</strong> [DD/MM/YYYY]<br/>
            &bull; <strong>Pickup Address:</strong> [Residential Address]<br/>
            &bull; <strong>Contact Number:</strong> [Mobile]<br/><br/>
            Kindly confirm the route and cab details at the earliest.<br/><br/>
            Regards,<br/>NOC Team
          </div>
        </div>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_cab">
          <li><input type="checkbox" data-key="cab_mail_sent"><label>Transportation request email sent to CAB team</label></li>
          <li><input type="checkbox" data-key="cab_confirmed"><label>Cab route and driver details confirmed</label></li>
          <li><input type="checkbox" data-key="route_shared"><label>Pickup details shared with the new employee</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('shift')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('gp')">Next: GP Access &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     5. GP ACCESS
  ──────────────────────────────────────── */
  {
    key: 'gp',
    title: 'GP Access (Global Protect)',
    checks: ['gp_account_created', 'gp_client_installed', 'gp_tested'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 5 of 10</div>
        <h1>&#128274; GP Access &ndash; Global Protect</h1>
        <p>Provide the new joinee with Global Protect VPN access to securely connect to NOC systems and internal tools.</p>
      </div>

      <div class="card">
        <h2>&#128274; What is Global Protect?</h2>
        <p>Global Protect (GP) is the company VPN solution used by NOC engineers to securely access internal systems, monitoring tools, and cloud infrastructure from any location.</p>
        <div class="action-grid">
          <div class="action-card"><div class="ac-icon">&#128274;</div><h4>Secure VPN</h4><p>Encrypted tunnel to internal NOC systems</p></div>
          <div class="action-card"><div class="ac-icon">&#127760;</div><h4>Remote Access</h4><p>Access tools from home or remote locations</p></div>
          <div class="action-card"><div class="ac-icon">&#128272;</div><h4>Azure SSO</h4><p>Authenticated via Microsoft Azure AD</p></div>
        </div>
      </div>

      <div class="card">
        <h2>&#9881;&#65039; Setup Steps</h2>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Create Azure AD Account</h4><p>Ensure the employee's Azure Active Directory account is created and active. Sign in at the Azure portal.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Assign GP License / Group</h4><p>Add the user to the <strong>NOC-VPN-Users</strong> security group in Azure AD to grant GP access.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Install Global Protect Client</h4><p>Download and install the Global Protect client on the company laptop. The installer is available in the IT software portal.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Configure Gateway</h4><p>Set the GP gateway address (provided by IT). The user authenticates with their Azure AD credentials + MFA.</p></div></div>
          <div class="step-row"><div class="snum">5</div><div class="sbody"><h4>Test Connection</h4><p>Connect to GP and verify access to internal systems (ServiceNow, SolarWinds portal, Nagios).</p></div></div>
        </div>
        <a class="link-btn" href="https://portal.azure.com" target="_blank">&#128279; Sign in to Microsoft Azure</a>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_gp">
          <li><input type="checkbox" data-key="gp_account_created"><label>Azure AD account created and active</label></li>
          <li><input type="checkbox" data-key="gp_client_installed"><label>Global Protect client installed on laptop</label></li>
          <li><input type="checkbox" data-key="gp_tested"><label>VPN connection tested and verified</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('cab')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('admin')">Next: Admin / AD / SW / Nagios &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     6. ADMIN / AD / SOLARWINDS / NAGIOS
  ──────────────────────────────────────── */
  {
    key: 'admin',
    title: 'Admin / AD / SolarWinds / Nagios',
    checks: ['ad_ticket_raised', 'ad_access_granted', 'sw_access_granted', 'nagios_access_granted'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 6 of 10</div>
        <h1>&#128736; Admin Access, AD Account, SolarWinds &amp; Nagios</h1>
        <p>Provision admin access, AD account, and access to key NOC monitoring tools &mdash; SolarWinds and Nagios.</p>
      </div>

      <div class="card">
        <h2>&#128736; ADMIN Access (AD Account)</h2>
        <p>The NOC team raises a ServiceNow ticket to request AD admin access for the new joinee.</p>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Raise ServiceNow Ticket</h4><p>Create a Request Item (RITM) in ServiceNow for AD account creation with admin privileges for the NOC role.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Manager Approval</h4><p>The ticket is routed to the line manager for approval. Ensure the manager approves within 24 hours.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Assign to System Infrastructure Team</h4><p>Once approved, the ticket is assigned to the <strong>System Infrastructure</strong> team for account creation and configuration.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Credentials Handed Over</h4><p>The new joinee receives their AD credentials securely. First login must change the password.</p></div></div>
        </div>
        <a class="link-btn-ghost" href="https://callidus.service-now.com" target="_blank">&#128203; Open ServiceNow &rarr;</a>
        <div class="alert alert-warn" style="margin-top:14px">&#9888;&#65039; Admin credentials must never be shared. Each engineer has their own personal admin account.</div>
      </div>

      <div class="card">
        <h2>&#127765; SolarWinds (SW) Access</h2>
        <p>SolarWinds is the primary network and infrastructure monitoring tool used by the NOC team.</p>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Obtain Admin Credentials</h4><p>The NOC team lead provides the new joinee with the shared SolarWinds admin credentials used for initial access setup.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Log In to SolarWinds</h4><p>Navigate to the SW portal and log in with the provided credentials. Set up a personal user profile.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Explore Dashboards</h4><p>Review the NOC-specific dashboards: Network Performance, Server Health, Alert Management.</p></div></div>
        </div>
        <a class="link-btn" href="https://sw-monitor.calliduscloud.com/Orion/Login.aspx?autologin=no&SuccessfulLogout=yes" target="_blank">&#128279; Open SolarWinds Portal</a>
      </div>

      <div class="card">
        <h2>&#128202; Nagios Access</h2>
        <p>Nagios is used for IT infrastructure monitoring — servers, services, and network devices.</p>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Receive Admin Credentials</h4><p>Nagios admin credentials are provided by the NOC team lead for initial access.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Log In to Nagios</h4><p>Navigate to the Callidus SaaS Ops Nagios Monitoring System and log in.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Familiarise with Monitoring Views</h4><p>Review host status, service status, and alert history pages relevant to NOC operations.</p></div></div>
        </div>
        <a class="link-btn" href="https://nagios.calliduscloud.com" target="_blank">&#128279; Open Nagios Monitoring</a>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_admin">
          <li><input type="checkbox" data-key="ad_ticket_raised"><label>ServiceNow ticket raised for AD admin access</label></li>
          <li><input type="checkbox" data-key="ad_access_granted"><label>AD account created and credentials received</label></li>
          <li><input type="checkbox" data-key="sw_access_granted"><label>SolarWinds access verified and dashboards reviewed</label></li>
          <li><input type="checkbox" data-key="nagios_access_granted"><label>Nagios access verified and monitoring views reviewed</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('gp')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('caldrs')">Next: CALD-RS Access &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     7. CALD-RS ACCESS
  ──────────────────────────────────────── */
  {
    key: 'caldrs',
    title: 'CALD-RS Access',
    checks: ['caldrs_ticket_raised', 'caldrs_approved', 'caldrs_access_granted'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 7 of 10</div>
        <h1>&#128193; CALD-RS Access</h1>
        <p>Grant access to CALD-RS for accessing specific directories like /var and handling leaver activities.</p>
      </div>

      <div class="card">
        <h2>&#128193; What is CALD-RS?</h2>
        <p>CALD-RS is a system access used by the NOC team to manage specific server directories (such as <code>/var</code>) and to handle <strong>leaver activities</strong> &mdash; the processes carried out when an employee leaves a role or the company, including revoking access and archiving data.</p>
        <div class="action-grid">
          <div class="action-card"><div class="ac-icon">&#128193;</div><h4>/var Directory</h4><p>Access to server log and variable data directories</p></div>
          <div class="action-card"><div class="ac-icon">&#128100;</div><h4>Leaver Activity</h4><p>Manage offboarding processes for departing staff</p></div>
          <div class="action-card"><div class="ac-icon">&#128203;</div><h4>ServiceNow</h4><p>Provisioned via a formal ticket workflow</p></div>
        </div>
      </div>

      <div class="card">
        <h2>&#9881;&#65039; Access Request Process</h2>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Raise ServiceNow Ticket</h4><p>Create a RITM in ServiceNow specifying CALD-RS access with the access level required (read/write, specific directories).</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Manager Approval</h4><p>The line manager reviews and approves the access request. Escalate if approval is delayed beyond 24 hours.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Assign to System Infrastructure</h4><p>Approved ticket is assigned to the System Infrastructure team who will provision the access.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Confirm Access</h4><p>Verify that the new joinee can access the required /var directories and perform a test leaver activity task under supervision.</p></div></div>
        </div>
        <a class="link-btn-ghost" href="https://callidus.service-now.com" target="_blank">&#128203; Open ServiceNow &rarr;</a>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_caldrs">
          <li><input type="checkbox" data-key="caldrs_ticket_raised"><label>ServiceNow ticket raised for CALD-RS access</label></li>
          <li><input type="checkbox" data-key="caldrs_approved"><label>Manager approval obtained</label></li>
          <li><input type="checkbox" data-key="caldrs_access_granted"><label>CALD-RS access granted and verified</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('admin')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('uptrends')">Next: Uptrends Access &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     8. UPTRENDS
  ──────────────────────────────────────── */
  {
    key: 'uptrends',
    title: 'Uptrends Access',
    checks: ['uptrends_account_created', 'uptrends_tested'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 8 of 10</div>
        <h1>&#128200; Uptrends Access</h1>
        <p>Grant the new joinee access to Uptrends for monitoring services and ensuring system availability.</p>
      </div>

      <div class="card">
        <h2>&#128200; What is Uptrends?</h2>
        <p>Uptrends is an external monitoring platform used by the NOC team to track the availability, performance, and uptime of customer-facing services and infrastructure endpoints.</p>
        <div class="action-grid">
          <div class="action-card"><div class="ac-icon">&#128200;</div><h4>Uptime Monitoring</h4><p>Track availability of URLs, APIs, and services</p></div>
          <div class="action-card"><div class="ac-icon">&#128680;</div><h4>Alerting</h4><p>Receive notifications when services go down</p></div>
          <div class="action-card"><div class="ac-icon">&#128202;</div><h4>Dashboards</h4><p>Real-time status dashboards for NOC operations</p></div>
        </div>
      </div>

      <div class="card">
        <h2>&#9881;&#65039; Access Setup</h2>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>NOC Team Grants Access</h4><p>The NOC team lead logs into the Uptrends admin panel and creates a new user account for the new joinee.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Configure Role &amp; Permissions</h4><p>Assign the appropriate role (Operator / Monitor) and grant access to relevant monitor groups for the NOC team.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Send Login Invite</h4><p>Uptrends sends an email invitation to the employee's company email. The employee sets their own password.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Verify Access</h4><p>The new joinee logs in and confirms they can see the correct dashboards and monitor statuses.</p></div></div>
        </div>
        <a class="link-btn" href="https://app.uptrends.com" target="_blank">&#128279; Open Uptrends &rarr;</a>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_uptrends">
          <li><input type="checkbox" data-key="uptrends_account_created"><label>Uptrends user account created and invitation sent</label></li>
          <li><input type="checkbox" data-key="uptrends_tested"><label>Login verified and dashboards accessible</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('caldrs')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('dynatrace')">Next: Dynatrace Access &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     9. DYNATRACE
  ──────────────────────────────────────── */
  {
    key: 'dynatrace',
    title: 'Dynatrace Access',
    checks: ['dynatrace_cam_raised', 'dynatrace_approved', 'dynatrace_access_verified'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 9 of 10</div>
        <h1>&#9889; Dynatrace Access</h1>
        <p>Submit a CAM request to gain access to Dynatrace — the performance monitoring and anomaly detection platform.</p>
      </div>

      <div class="card">
        <h2>&#9889; What is Dynatrace?</h2>
        <p>Dynatrace is an AI-powered observability platform used to monitor application performance, infrastructure health, and detect anomalies in real-time across the cloud environment.</p>
        <div class="action-grid">
          <div class="action-card"><div class="ac-icon">&#9889;</div><h4>APM</h4><p>Application Performance Monitoring across all services</p></div>
          <div class="action-card"><div class="ac-icon">&#129302;</div><h4>AI Detection</h4><p>Automatically detects anomalies and root causes</p></div>
          <div class="action-card"><div class="ac-icon">&#128202;</div><h4>Full Stack</h4><p>Monitors cloud, containers, microservices &amp; hosts</p></div>
        </div>
      </div>

      <div class="card">
        <h2>&#128203; CAM Request Process</h2>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Submit CAM Request</h4><p>The NOC team submits a CAM (Central Access Management) request for Dynatrace access, specifying the employee's role and required access level.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Approval by Relevant Stakeholders</h4><p>The CAM request is reviewed and approved by the team manager and Dynatrace environment admin. Typical SLA: 1&ndash;2 business days.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Access Provisioned</h4><p>Once approved, the user is added to the relevant Dynatrace environment and management zone.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Verify Access</h4><p>Log into the Dynatrace production environment and confirm that relevant dashboards and management zones are visible.</p></div></div>
        </div>
        <a class="link-btn" href="https://cam.calliduscloud.com" target="_blank">&#128279; Open CAM (Production) &rarr;</a>
      </div>

      <div class="card">
        <h2>&#9989; Checklist</h2>
        <ul class="chk-list" id="chk_dynatrace">
          <li><input type="checkbox" data-key="dynatrace_cam_raised"><label>CAM request submitted for Dynatrace access</label></li>
          <li><input type="checkbox" data-key="dynatrace_approved"><label>CAM request approved by relevant stakeholders</label></li>
          <li><input type="checkbox" data-key="dynatrace_access_verified"><label>Dynatrace login verified and dashboards accessible</label></li>
        </ul>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('uptrends')">&#8592; Previous</button>
        <button class="nav-arrow primary" onclick="goTo('snow')">Next: ServiceNow Access &#8594;</button>
      </div>`
  },

  /* ────────────────────────────────────────
     10. SERVICENOW
  ──────────────────────────────────────── */
  {
    key: 'snow',
    title: 'ServiceNow Access',
    checks: ['snow_request_raised', 'snow_approved', 'snow_access_verified', 'snow_training_done'],
    html: `
      <div class="hero">
        <div class="hero-step">Step 10 of 10</div>
        <h1>&#127381; ServiceNow Access</h1>
        <p>Submit a request for ServiceNow access to manage incidents, requests, and service management tasks.</p>
      </div>

      <div class="card">
        <h2>&#127381; What is ServiceNow?</h2>
        <p>ServiceNow (SNOW) is the enterprise ITSM platform used across the organisation for incident management, change requests, service requests, and CMDB. NOC engineers use it daily to log, track, and resolve incidents.</p>
        <div class="action-grid">
          <div class="action-card"><div class="ac-icon">&#128680;</div><h4>Incident Mgmt</h4><p>Log, assign, and resolve operational incidents</p></div>
          <div class="action-card"><div class="ac-icon">&#128203;</div><h4>Service Requests</h4><p>Raise and track IT and infrastructure requests</p></div>
          <div class="action-card"><div class="ac-icon">&#128202;</div><h4>Dashboards</h4><p>Real-time NOC performance and SLA views</p></div>
          <div class="action-card"><div class="ac-icon">&#128736;</div><h4>Change Mgmt</h4><p>Review and implement change advisory requests</p></div>
        </div>
      </div>

      <div class="card">
        <h2>&#9881;&#65039; Access Request Process</h2>
        <div class="steps">
          <div class="step-row"><div class="snum">1</div><div class="sbody"><h4>Submit Access Request</h4><p>Navigate to the ServiceNow portal and submit an access request for the NOC operator role. Include manager name and employee details.</p></div></div>
          <div class="step-row"><div class="snum">2</div><div class="sbody"><h4>Manager &amp; Role Approval</h4><p>The request is routed to the line manager and ServiceNow admin for approval. SLA: 1 business day.</p></div></div>
          <div class="step-row"><div class="snum">3</div><div class="sbody"><h4>Account Provisioned</h4><p>The NOC role is assigned in ServiceNow, including access to the CSM/FSM Configurable Workspace.</p></div></div>
          <div class="step-row"><div class="snum">4</div><div class="sbody"><h4>Verify Access &amp; Training</h4><p>Log in, confirm dashboard access, and complete the ServiceNow NOC orientation walkthrough.</p></div></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
          <a class="link-btn" href="https://callidus.service-now.com/now/nav/ui/classic/params/target/%24pa_dashboard.do" target="_blank">&#128279; Get Authorizations</a>
          <a class="link-btn-ghost" href="https://callidus.service-now.com" target="_blank">&#128279; Open ServiceNow Workspace</a>
        </div>
      </div>

      <div class="card">
        <h2>&#9989; Final Checklist</h2>
        <ul class="chk-list" id="chk_snow">
          <li><input type="checkbox" data-key="snow_request_raised"><label>ServiceNow access request submitted</label></li>
          <li><input type="checkbox" data-key="snow_approved"><label>Request approved by manager and SNOW admin</label></li>
          <li><input type="checkbox" data-key="snow_access_verified"><label>Logged in and CSM/FSM workspace accessible</label></li>
          <li><input type="checkbox" data-key="snow_training_done"><label>ServiceNow NOC orientation walkthrough completed</label></li>
        </ul>
      </div>

      <div class="card" style="background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7">
        <h2 style="color:#065f46">&#127881; Onboarding Complete!</h2>
        <p style="color:#047857">Congratulations! All 10 onboarding steps have been covered. The new joinee is now equipped with all required access, tools, and information to begin NOC operations.</p>
        <div class="alert alert-success" style="margin-top:12px">&#128218; Next: Schedule a NOC tool walkthrough session with the team lead in the first week.</div>
      </div>

      <div class="page-nav">
        <button class="nav-arrow" onclick="goTo('dynatrace')">&#8592; Previous</button>
        <button class="nav-arrow" onclick="goTo('laptop')" style="background:var(--blue-xl);border-color:#bfdbfe;color:var(--blue)">&#8634; Start Over</button>
      </div>`
  }
];

/* ── All check keys (flat list) ── */
const ALL_KEYS = PAGES.flatMap(p => p.checks);
