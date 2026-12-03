/* ╔══════════════════════════════════════════════════════════════════╗
   ║  Stacksnap.jsx — StackSnap (Orders & Inventory)                  ║
   ║                                                                  ║
   ║  1) STACKSNAP_PROJECT → the project data (edit text here)        ║
   ║  2) StackSnap()       → the "Details" content shown in the popup ║
   ╚══════════════════════════════════════════════════════════════════╝ */

/* ---- PROJECT IMAGE ----
   Save a screenshot as photos/stacksnap.png (or .jpg / .webp). It shows up
   automatically. If no file exists, the card shows the plain placeholder
   instead, so the build never breaks. */
const stacksnapFiles = import.meta.glob('../photos/[Ss]tacksnap.{png,jpg,jpeg,webp}', { eager: true })
const STACKSNAP_IMG = Object.values(stacksnapFiles)[0]?.default || null

/* ---- SWIMLANE DIAGRAM ----
   Link: the draw.io file on Google Drive (set sharing to "Anyone with the link").
   Picture (optional): export the diagram from draw.io as PNG and save it as
   photos/stacksnapswimlane.png. It shows up automatically. If no file exists,
   only the link shows, so the build never breaks.
   Leave the link as '' to hide this section until the diagram is ready. */
const STACKSNAP_SWIMLANE_LINK =
  'https://drive.google.com/file/d/1Od0kuEqM9u9lPJbn-8u8vHBMILdjXGAw/view?usp=sharing'

const stacksnapSwimlaneFiles = import.meta.glob('../photos/stacksnapswimlane*.png', { eager: true })
const STACKSNAP_SWIMLANE_IMG = Object.values(stacksnapSwimlaneFiles)[0]?.default || null

/* ---- SYSTEM DOCUMENTATION ----
   Link: the process narrative PDF on Google Drive (set sharing to
   "Anyone with the link"). Leave as '' to hide this section. */
const STACKSNAP_DOCS_LINK =
  'https://drive.google.com/drive/folders/1FEaPPH-wa9jxt0b2uh9A6h9T4LuQ-reo?usp=sharing'

/* ---- DATA: everything about StackSnap ---- */
export const STACKSNAP_PROJECT = {
  title: 'StackSnap',
  desc: 'An orders and inventory web app for small businesses: manage products and stock, take customer orders, and see sales, pending orders, and low-stock items on a dashboard.',
  long: 'StackSnap is an orders and inventory web app with three connected pages: Dashboard, Products, and Orders. Products hold a name, price, and stock count, and anything with 5 or fewer units left is flagged as low stock. Orders are built from one or more products, get a live total, and move from Pending to Delivered. The Dashboard turns that data into total sales, total orders, pending orders, and low-stock products. Unlike a browser-only app, the data lives in a real PostgreSQL database, so it is the same on every device.',
  image: STACKSNAP_IMG,
  link: 'https://stacksnap-omega.vercel.app/',
  role: 'Full-stack developer (design, build, deploy)',
  tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Neon', 'Vercel'],

  /* ---- CASE STUDY: the questions interviewers ask ---- */
  problem:
    'Small shops often track stock in a notebook or a spreadsheet and write orders on paper. Stock runs out without warning, it is hard to tell which orders are still unpaid, and nobody can see at a glance how the shop is doing. StackSnap keeps products, stock, orders, and sales in one place, warns the owner about low stock, and shows pending orders and sales on a single dashboard.',

  approach: [
    'Why Next.js (App Router): pages are rendered on the server, so the Dashboard, Products, and Orders pages can read straight from the database. Server actions handle saving, so there is no separate API to build and maintain.',
    'Why TypeScript: money and stock are the wrong things to get wrong. Types such as OrderHeader, OrderItem, and OrderStatus catch mistakes, like a wrong status value, before the app runs.',
    'Why PostgreSQL on Neon instead of local storage: orders and products relate to each other (an order has many items, and each item points to a product). A relational database models that properly, keeps the data on the server, and can be viewed and checked in the Neon console.',
    'Why Vercel: it deploys straight from GitHub and works naturally with Next.js, so every push can become a live version with no server to manage.',
  ],

  hardPart: [
    'Modeling an order with many items: an order is saved as one header (customer, status, date) plus separate item rows (product, quantity, unit price, line total) in the order_items table. This keeps each order correct even if a product price changes later.',
    'Building the New order form: the user can add and remove product rows, and the total has to update as products and quantities change. The form keeps the Place order button disabled until it is complete.',
    'Keeping the pages in sync: after a product or order is saved, the Dashboard totals, the low-stock list, and the order list must all show the new numbers. Server actions refresh the affected pages after each change.',
    'Validating on both sides: forms show clear messages such as "Name is required," and the server checks the data again (including allowed order statuses) before anything is written to the database.',
  ],

  result: [
    'Deployed and running at the live link above, with data stored in a real PostgreSQL database.',
    'All three pages work end to end: Dashboard, Products (add, edit, delete), and Orders (create and update status).',
    'Low-stock warnings show in the products table and on the Dashboard.',
    'Works on both phones and desktops.',
  ],

  retrospective: [
    'Add authentication. Right now anyone with the link can open the app. User accounts and roles (owner and staff) would protect the shop\'s data.',
    'Write automated tests for the money and stock calculations (order totals, sales totals, low-stock counts), since a small bug there gives wrong numbers.',
    'Make the low-stock limit editable per product instead of one fixed number, and add search and filters to the Products and Orders lists.',
    'Clean up the database by removing unused tables and keeping one set of order tables.',
  ],

  swimlaneExplain:
    'This swimlane diagram shows who does what in the system, with one lane each for the user, the Next.js pages, the server actions, and the PostgreSQL database. The user only enters data and makes choices. The Next.js pages show the forms and results and check the input. The server actions validate the request again, apply the order rules, and read and write records. The database only stores and returns data. I separated the lanes on purpose so that each part has one job, the browser never talks to the database directly, and a rule such as order validation lives in one place.',

  /* ---- FLOWCHART: how the app works, step by step ---- */
  flowchart: [
    { type: 'start', text: 'Open StackSnap' },
    { type: 'data', text: 'Server loads products, orders and totals from PostgreSQL' },
    {
      type: 'decision',
      text: 'Which page does the user choose?',
      branches: [
        { label: 'Dashboard', text: 'See total sales, total orders, pending orders, low-stock products, and recent orders' },
        { label: 'Products', text: 'Add, edit, or delete a product (low-stock badge at 5 or fewer units)' },
        { label: 'Orders', text: 'Create an order with one or more products, or change an order\'s status' },
      ],
    },
    { type: 'data', text: 'Server action validates the input and saves it to PostgreSQL' },
    { type: 'data', text: 'Pages refresh with the new stock, orders and totals' },
    { type: 'end', text: 'Close the app' },
  ],

  /* ---- HOW A RECORD MOVES THROUGH THE SYSTEM ---- */
  workflow: [
    'The user adds products with a name, price, and stock. Products with 5 or fewer units are marked Low stock',
    'The user creates an order: enters the customer name, picks products and quantities, and sees the total update before placing it',
    'The order is saved as Pending, together with its items, and shows in the Orders list and in Recent orders on the Dashboard',
    'As the customer pays and the goods are handed over, the user changes the status in the Orders list, and paid and delivered orders are counted in Total sales',
  ],

  /* ---- FEATURES, grouped by the page they belong to ---- */
  homeFeatures: [
    'Welcome page with shortcuts to Products and Dashboard',
    'Cards that explain each module and link straight to it',
  ],

  dashboardFeatures: [
    'Four summary cards: total sales, total orders, pending orders, and low-stock products',
    'Total sales counts only paid and delivered orders',
    'Pending and low-stock cards are highlighted when their count is above zero',
    'Low stock panel with a link to manage products',
    'Recent orders panel with customer, order number, date, total, and status',
  ],

  productsFeatures: [
    'Add a product with a name, price (₱), and stock',
    'Form validation with a message under each empty field',
    'Edit a product in place with Save and Cancel',
    'Delete a product that is no longer sold',
    'Low stock badge on any product with 5 or fewer units',
  ],

  ordersFeatures: [
    'Orders list with customer, order number, item count, total, date, and status',
    'Change an order\'s status from a dropdown, from Pending to Delivered',
    'New order form with a customer name and any number of product rows',
    'Add another product or remove a row, with the total updating live',
    'Place order stays disabled until the order is complete, and Cancel returns to the list without saving',
  ],

  generalFeatures: [
    'Three pages switched from one navigation bar',
    'Data saved in a PostgreSQL database, so it persists and works on any device',
    'Dark glass design with peso (₱) formatting, responsive for phones and desktops',
    'Input validated in the form and again on the server before anything is saved',
  ],

  /* ---- FRONT END ---- */
  frontend: {
    languages: ['TypeScript', 'JavaScript (ES6+)', 'JSX / TSX', 'HTML5', 'CSS3'],
    tools: ['Next.js (App Router)', 'React', 'ESLint', 'npm'],
    techniques: [
      'File-based routing with the App Router, including a dynamic route for orders (/orders/[id])',
      'Server components that read directly from the database',
      'Server actions for adding, editing, and deleting records',
      'Suspense for loading states, plus error and not-found handling',
      'Client components for interactive parts such as the status dropdown and order form',
      'Shared layout with a navigation bar across all pages',
      'Separate stylesheets per page plus global styles',
      'Reusable helpers for peso and date formatting',
    ],
    storage: 'PostgreSQL on Neon (products, orders, and order items)',
    hosting: 'Vercel',
  },

  /* ---- BACK END ---- */
  backend: {
    languages: ['TypeScript', 'SQL'],
    tools: ['Next.js server actions', 'PostgreSQL', 'Neon (serverless Postgres)'],
    techniques: [
      'Relational design: products, orders, and order_items linked by ids',
      'Numeric(10,2) prices to avoid rounding errors with money',
      'Timestamps on every record for order dates',
      'Server-side validation of order data and statuses',
      'Database queries through a small shared helper',
    ],
  },

  /* Other tools and workflow */
  workflowTools: ['Git', 'GitHub', 'VS Code', 'Neon console', 'Vercel'],

  /* Concepts practiced, commonly listed in job requirements */
  concepts: [
    'Full-stack development with Next.js (App Router, server components, server actions)',
    'Type-safe code with TypeScript',
    'Relational database design (one-to-many: order to items)',
    'Writing SQL queries against PostgreSQL',
    'Derived data: sales, pending, and low-stock counts calculated from stored records',
    'Business-rule validation on the client and the server',
    'Dynamic routing and loading and error states',
    'Money handling with fixed decimal precision',
    'Responsive UI design',
    'Cloud deployment (Vercel, Neon) and version control (Git)',
  ],

  /* ---- DESIGN DECISIONS AND LIMITS ---- */
  decisions: [
    'There is no login yet, so anyone with the link can use the app.',
    'Low stock uses one fixed limit of 5 units for every product.',
    'Order status moves from Pending to Delivered, and only paid and delivered orders count as sales.',
    'Next step: add authentication and roles, automated tests, and editable low-stock limits.',
  ],
}

/* ---- styles for the flowchart (inline, so no extra CSS file is needed) ---- */
const FLOW = {
  box: {
    padding: '10px 14px',
    borderRadius: '10px',
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(255,255,255,0.05)',
    fontSize: '0.92rem',
    lineHeight: 1.45,
    textAlign: 'center',
  },
  start: { background: '#000', color: '#fff', borderRadius: '999px' },
  end: { background: '#fff', color: '#000', borderRadius: '999px' },
  data: { background: 'rgba(255,242,204,0.12)', borderColor: 'rgba(214,182,86,0.6)' },
  decision: { background: 'rgba(255,242,204,0.12)', borderColor: 'rgba(214,182,86,0.6)' },
  arrow: { textAlign: 'center', color: '#9a9aa8', fontSize: '1rem', lineHeight: 1, margin: '4px 0' },
}

/* ---- small helpers ---- */
function ChipGroup({ title, items }) {
  return (
    <>
      <h4 className="modal-sub">{title}</h4>
      <div className="chips">
        {items.map((i) => <span key={i} className="chip">{i}</span>)}
      </div>
    </>
  )
}

function BulletGroup({ title, items }) {
  return (
    <>
      <h4 className="modal-sub">{title}</h4>
      <ul className="modal-list">
        {items.map((f) => <li key={f}>{f}</li>)}
      </ul>
    </>
  )
}

/* ---- COMPONENT: the flowchart, drawn with styled boxes and arrows ---- */
function FlowChart({ steps }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', margin: '12px 0 8px' }}>
      {steps.map((s, i) => {
        const isLast = i === steps.length - 1
        const style = { ...FLOW.box, ...(FLOW[s.type] || {}) }

        return (
          <div key={i}>
            {s.type === 'decision' ? (
              <>
                <div style={style}><strong>{s.text}</strong></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '8px', marginTop: '8px' }}>
                  {s.branches.map((b) => (
                    <div key={b.label} style={{ ...FLOW.box, textAlign: 'left', fontSize: '0.85rem' }}>
                      <strong>{b.label}:</strong> {b.text}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div style={style}>{s.text}</div>
            )}
            {!isLast && <div style={FLOW.arrow}>↓</div>}
          </div>
        )
      })}
    </div>
  )
}

/* ---- COMPONENT: the Details content for the popup ---- */
function StackSnap() {
  const p = STACKSNAP_PROJECT

  return (
    <>
      <h4 className="modal-sub">About this project</h4>
      <p className="modal-text">{p.long}</p>

      <h4 className="modal-sub">The problem</h4>
      <p className="modal-text">{p.problem}</p>

      <BulletGroup title="My approach: why these choices" items={p.approach} />

      <h4 className="modal-sub">How the app works</h4>
      <FlowChart steps={p.flowchart} />

      <h4 className="modal-sub">How an order moves through the system</h4>
      <ol className="modal-list">
        {p.workflow.map((s) => <li key={s}>{s}</li>)}
      </ol>

      {/* SYSTEM FLOW (swimlane), shown only when a link or picture is set */}
      {(STACKSNAP_SWIMLANE_LINK || STACKSNAP_SWIMLANE_IMG) && (
        <>
          <h4 className="modal-sub">System flow (swimlane diagram)</h4>
          <p className="modal-text">{p.swimlaneExplain}</p>
          {STACKSNAP_SWIMLANE_IMG && (
            <a href={STACKSNAP_SWIMLANE_LINK || undefined} target="_blank" rel="noopener noreferrer">
              <img
                src={STACKSNAP_SWIMLANE_IMG}
                alt="Swimlane diagram of StackSnap showing the user, the Next.js pages, the server actions, and the PostgreSQL database"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px', marginBottom: '12px' }}
              />
            </a>
          )}
          {STACKSNAP_SWIMLANE_LINK && (
            <p>
              <a className="btn ghost" href={STACKSNAP_SWIMLANE_LINK} target="_blank" rel="noopener noreferrer">
                Open the swimlane file →
              </a>
            </p>
          )}
        </>
      )}

      {/* SYSTEM DOCUMENTATION, shown only when a link is set */}
      {STACKSNAP_DOCS_LINK && (
        <>
          <h4 className="modal-sub">System documentation</h4>
          <p className="modal-text">
            The process narrative for the system: its purpose, participants, inputs, step-by-step flow for each page, decision points, exceptions, and outputs.
          </p>
          <p>
            <a className="btn ghost" href={STACKSNAP_DOCS_LINK} target="_blank" rel="noopener noreferrer">
              Open the documentation →
            </a>
          </p>
        </>
      )}

      <BulletGroup title="Home page" items={p.homeFeatures} />
      <BulletGroup title="Dashboard page" items={p.dashboardFeatures} />
      <BulletGroup title="Products page" items={p.productsFeatures} />
      <BulletGroup title="Orders page" items={p.ordersFeatures} />
      <BulletGroup title="Across the app" items={p.generalFeatures} />

      <BulletGroup title="The hardest parts and how I solved them" items={p.hardPart} />
      <BulletGroup title="Result" items={p.result} />
      <BulletGroup title="What I would do differently" items={p.retrospective} />

      <h4 className="modal-sub">My role</h4>
      <p className="modal-text">{p.role}</p>

      <ChipGroup title="Front end: languages" items={p.frontend.languages} />
      <ChipGroup title="Front end: frameworks and tools" items={p.frontend.tools} />
      <BulletGroup title="Front end: techniques" items={p.frontend.techniques} />

      <ChipGroup title="Back end: languages" items={p.backend.languages} />
      <ChipGroup title="Back end: frameworks and tools" items={p.backend.tools} />
      <BulletGroup title="Back end: techniques" items={p.backend.techniques} />

      <p className="modal-text">Data storage: {p.frontend.storage}</p>
      <p className="modal-text">Hosted on: {p.frontend.hosting}</p>

      <ChipGroup title="Workflow and tools" items={p.workflowTools} />
      <ChipGroup title="Concepts I practiced" items={p.concepts} />

      <BulletGroup title="Design decisions and next steps" items={p.decisions} />
    </>
  )
}

export default StackSnap