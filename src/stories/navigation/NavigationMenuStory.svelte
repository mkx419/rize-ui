<script lang="ts">
  import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
  } from "#lib/components/navigation-menu/index.ts";
</script>

<div class="min-h-56">
  <NavigationMenu aria-label="サイトナビゲーション">
    <NavigationMenuList>
      <NavigationMenuItem value="services">
        <NavigationMenuTrigger>オンライン手続き</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div class="grid w-72 gap-1">
            <NavigationMenuLink href="#resident">
              <div>
                <div class="font-bold text-neutral-fg">住民票・戸籍</div>
                <div class="text-caption text-neutral-fg-muted">
                  マイナンバーカードによるオンライン交付申請
                </div>
              </div>
            </NavigationMenuLink>
            <NavigationMenuLink href="#moving">
              <div>
                <div class="font-bold text-neutral-fg">引越しワンストップ</div>
                <div class="text-caption text-neutral-fg-muted">
                  転出届・来庁予定の事前登録
                </div>
              </div>
            </NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>

      <NavigationMenuItem value="guidelines">
        <NavigationMenuTrigger>デザインガイド</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div class="grid w-64 gap-1">
            <NavigationMenuLink href="#colors">
              カラーシステム (APCA-W3)
            </NavigationMenuLink>
            <NavigationMenuLink href="#accessibility">
              アクセシビリティ基準
            </NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>

      <NavigationMenuItem>
        <NavigationMenuLink href="#faq">よくある質問</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</div>
