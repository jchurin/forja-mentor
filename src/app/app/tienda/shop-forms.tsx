"use client";

import { useActionState, useState } from "react";
import { buyFreezeAction, redeemXpAction, type GameState } from "@/actions/game";
import { Button, Panel } from "@/components/ui";

export function ShopForms(p: { xpAvailable: number; gems: number; freezes: number; maxFreezes: number; freezePrice: number; xpPerBlock: number; gemsPerBlock: number }) {
  const [redeem, redeemAction, redeeming] = useActionState<GameState, FormData>(redeemXpAction, {});
  const [freeze, freezeAction, buying] = useActionState<GameState, FormData>(buyFreezeAction, {});
  const maxBlocks = Math.floor(p.xpAvailable / p.xpPerBlock);
  const [blocks, setBlocks] = useState(Math.min(1, maxBlocks) || 1);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Panel>
        <h2 className="text-xl font-semibold">Canjear XP por gemas</h2>
        <p className="mt-1 text-ink-2">Cada {p.xpPerBlock} XP valen {p.gemsPerBlock} gemas. Tu XP total no baja: sigue contando para tu nivel y tu liga.</p>
        <form action={redeemAction} className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="blocks" className="mb-1 block text-sm font-semibold">Canjes</label>
            <input id="blocks" name="blocks" type="number" min={1} max={Math.max(1, maxBlocks)} value={blocks} onChange={(e) => setBlocks(Number(e.target.value))}
              className="h-11 w-24 rounded-lg border border-line bg-bg px-3 text-base" />
          </div>
          <Button type="submit" disabled={redeeming || maxBlocks < 1}>
            {maxBlocks < 1 ? `Necesitas ${p.xpPerBlock} XP` : `Canjear ${blocks * p.xpPerBlock} XP → ${blocks * p.gemsPerBlock} 💎`}
          </Button>
        </form>
        {redeem.ok && <p role="status" className="mt-3 text-sm text-success" data-testid="redeem-ok">{redeem.ok}</p>}
        {redeem.error && <p role="alert" className="mt-3 text-sm text-danger">{redeem.error}</p>}
      </Panel>
      <Panel>
        <h2 className="text-xl font-semibold"><span aria-hidden="true">🛡️</span> Protector de racha</h2>
        <p className="mt-1 text-ink-2">
          Si un día no llegas a tu meta, un protector se usa solo y tu racha sigue. Puedes tener hasta {p.maxFreezes}.
        </p>
        <form action={freezeAction} className="mt-4">
          <Button type="submit" disabled={buying || p.freezes >= p.maxFreezes || p.gems < p.freezePrice}>
            {p.freezes >= p.maxFreezes ? "Ya tienes el máximo" : `Comprar por ${p.freezePrice} 💎`}
          </Button>
        </form>
        {p.gems < p.freezePrice && p.freezes < p.maxFreezes && <p className="mt-2 text-sm text-ink-2">Te faltan {p.freezePrice - p.gems} gemas.</p>}
        {freeze.ok && <p role="status" className="mt-3 text-sm text-success" data-testid="freeze-ok">{freeze.ok}</p>}
        {freeze.error && <p role="alert" className="mt-3 text-sm text-danger">{freeze.error}</p>}
      </Panel>
    </div>
  );
}
