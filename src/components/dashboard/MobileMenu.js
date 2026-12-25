"use client";

import { useState } from "react";
import { Button, Drawer } from "@heroui/react";
import Icon from "@/components/dashboard/Icon";
import NavLinks from "@/components/dashboard/NavLinks";
import Logo from "@/components/ui/Logo";

// Menu button and slide-in sidebar for small screens
export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Button isIconOnly variant="ghost" aria-label="Open menu" onPress={() => setIsOpen(true)}>
        <Icon path="M4 7h16M4 12h16M4 17h16" />
      </Button>
      <Drawer.Backdrop isOpen={isOpen} onOpenChange={setIsOpen} className="lg:hidden">
        <Drawer.Content placement="left">
          <Drawer.Dialog className="w-72 max-w-[85vw]">
            <Drawer.CloseTrigger aria-label="Close menu" />
            <Drawer.Header>
              <Drawer.Heading className="text-xl font-semibold tracking-tight">
                <Logo />
              </Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <NavLinks onNavigate={() => setIsOpen(false)} />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>
  );
}
