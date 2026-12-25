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
      <NavigationMenuItem value="products">
        <NavigationMenuTrigger>プロダクト</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div class="grid w-72 gap-1">
            <NavigationMenuLink href="#workspace">
              <div>
                <div class="font-bold text-neutral-fg">ワークスペース</div>
                <div class="text-caption text-neutral-fg-muted">
                  タスク管理とドキュメント共有を一元化
                </div>
              </div>
            </NavigationMenuLink>
            <NavigationMenuLink href="#analytics">
              <div>
                <div class="font-bold text-neutral-fg">アナリティクス</div>
                <div class="text-caption text-neutral-fg-muted">
                  利用状況とパフォーマンスをリアルタイム可視化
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
        <NavigationMenuLink href="#pricing">料金プラン</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</div>
