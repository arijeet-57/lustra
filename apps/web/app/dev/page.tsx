"use client";

import { useState } from "react";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Input,
  Modal,
  Drawer,
  Tabs,
  Tooltip,
  Dropdown,
  Carousel,
  Navbar,
  Sidebar,
  FadeIn,
  TiltCard,
  StaggerList,
  StaggerItem,
} from "@lustra/ui";

export default function DevPage() {
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar
        logo={<span className="font-semibold text-text">Lustra<span className="text-silver"> — Dev Kit</span></span>}
        items={[
          { href: "/dev#buttons", label: "Buttons" },
          { href: "/dev#cards", label: "Cards" },
          { href: "/dev#forms", label: "Forms" },
          { href: "/dev#overlays", label: "Overlays" },
          { href: "/dev#motion", label: "Motion" },
        ]}
        actions={<Badge variant="info">Dev Only</Badge>}
      />

      <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col gap-20">

        {/* Buttons */}
        <section id="buttons">
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Button</h2>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="primary" size="lg">Large</Button>
              <Button variant="primary" loading>Loading</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
          </FadeIn>
        </section>

        {/* Badges */}
        <section>
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Badge</h2>
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
            </div>
          </FadeIn>
        </section>

        {/* Cards */}
        <section id="cards">
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Card</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader><p className="font-medium text-text">Default Card</p></CardHeader>
                <CardBody><p className="text-sm text-muted">Standard surface card with border.</p></CardBody>
                <CardFooter><Badge>Tag</Badge></CardFooter>
              </Card>
              <Card elevated>
                <CardHeader><p className="font-medium text-text">Elevated Card</p></CardHeader>
                <CardBody><p className="text-sm text-muted">Elevated with luxury shadow.</p></CardBody>
                <CardFooter><Badge variant="success">Live</Badge></CardFooter>
              </Card>
              <Card hover elevated>
                <CardHeader><p className="font-medium text-text">Hover Card</p></CardHeader>
                <CardBody><p className="text-sm text-muted">Lifts on hover with spring motion.</p></CardBody>
                <CardFooter><Badge variant="info">New</Badge></CardFooter>
              </Card>
            </div>
          </FadeIn>
        </section>

        {/* Forms */}
        <section id="forms">
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Input</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl">
              <Input label="Email" placeholder="you@example.com" type="email" />
              <Input label="Search" placeholder="Search designs…" prefix="⌕" />
              <Input label="Price" placeholder="0.00" prefix="$" suffix="USD" />
              <Input label="Error state" placeholder="Enter value" error="This field is required" />
              <Input label="With hint" placeholder="Username" hint="Letters and numbers only" />
            </div>
          </FadeIn>
        </section>

        {/* Tabs */}
        <section>
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Tabs</h2>
            <Tabs
              tabs={[
                { key: "overview", label: "Overview", content: <p className="text-sm text-muted">Overview tab content goes here.</p> },
                { key: "details", label: "Details", content: <p className="text-sm text-muted">Details tab content goes here.</p> },
                { key: "reviews", label: "Reviews", content: <p className="text-sm text-muted">Reviews tab content goes here.</p> },
              ]}
            />
          </FadeIn>
        </section>

        {/* Tooltip + Dropdown */}
        <section>
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Tooltip & Dropdown</h2>
            <div className="flex flex-wrap items-center gap-6">
              <Tooltip content="This is a tooltip">
                <Button variant="secondary">Hover me</Button>
              </Tooltip>
              <Tooltip content="Bottom tooltip" side="bottom">
                <Button variant="secondary">Bottom</Button>
              </Tooltip>
              <Dropdown
                trigger={<Button variant="secondary">Open menu ▾</Button>}
                items={[
                  { key: "edit", label: "Edit design" },
                  { key: "duplicate", label: "Duplicate" },
                  { key: "archive", label: "Archive", danger: true },
                ]}
              />
            </div>
          </FadeIn>
        </section>

        {/* Carousel */}
        <section>
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Carousel</h2>
            <div className="max-w-md">
              <Carousel
                items={[
                  <div key="1" className="h-40 bg-elevated rounded-lg flex items-center justify-center text-muted text-sm">Slide 1</div>,
                  <div key="2" className="h-40 bg-surface border border-border rounded-lg flex items-center justify-center text-muted text-sm">Slide 2</div>,
                  <div key="3" className="h-40 bg-elevated rounded-lg flex items-center justify-center text-silver text-sm font-medium">Slide 3</div>,
                ]}
              />
            </div>
          </FadeIn>
        </section>

        {/* Overlays */}
        <section id="overlays">
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Modal & Drawer</h2>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setModal(true)}>Open Modal</Button>
              <Button variant="secondary" onClick={() => setDrawer(true)}>Open Drawer</Button>
            </div>
          </FadeIn>

          <Modal open={modal} onClose={() => setModal(false)} title="Example Modal" size="md">
            <p className="text-sm text-muted leading-relaxed">
              This modal uses a spring animation, backdrop blur, and Escape key dismissal.
              It is portal-rendered to document.body.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setModal(false)}>Confirm</Button>
            </div>
          </Modal>

          <Drawer open={drawer} onClose={() => setDrawer(false)} title="Example Drawer" side="right">
            <p className="text-sm text-muted">This drawer slides in from the right with a spring transition.</p>
            <div className="mt-6">
              <Input label="Search" placeholder="Search…" />
            </div>
          </Drawer>
        </section>

        {/* Motion */}
        <section id="motion">
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Motion Primitives</h2>
          </FadeIn>

          <div className="mb-8">
            <p className="text-xs text-muted mb-4 uppercase tracking-widest">3D Tilt Card</p>
            <TiltCard className="w-64">
              <Card elevated>
                <CardBody>
                  <p className="font-medium text-text">Tilt me</p>
                  <p className="text-sm text-muted mt-1">Move your mouse over this card.</p>
                </CardBody>
              </Card>
            </TiltCard>
          </div>

          <div>
            <p className="text-xs text-muted mb-4 uppercase tracking-widest">Stagger List</p>
            <StaggerList className="flex flex-col gap-2 max-w-xs">
              {["Dashboard Template", "Landing Page Kit", "Admin Panel", "Portfolio"].map((item) => (
                <StaggerItem key={item}>
                  <Card>
                    <CardBody>
                      <p className="text-sm text-silver">{item}</p>
                    </CardBody>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        </section>

        {/* Sidebar preview */}
        <section>
          <FadeIn>
            <h2 className="text-lg font-semibold text-silver mb-6">Sidebar</h2>
            <div className="border border-border rounded-xl overflow-hidden h-80 flex">
              <Sidebar
                className="h-full static"
                header={<span className="text-sm font-semibold text-text">Creator</span>}
                sections={[
                  {
                    title: "Designs",
                    items: [
                      { href: "#", label: "My Designs", active: true, badge: 12 },
                      { href: "#", label: "Upload New" },
                      { href: "#", label: "Analytics" },
                    ],
                  },
                  {
                    title: "Account",
                    items: [
                      { href: "#", label: "Settings" },
                      { href: "#", label: "Payouts" },
                    ],
                  },
                ]}
              />
              <div className="flex-1 bg-bg p-6">
                <p className="text-sm text-muted">Main content area</p>
              </div>
            </div>
          </FadeIn>
        </section>

      </div>
    </div>
  );
}
