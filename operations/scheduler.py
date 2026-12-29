"""Propostas de vencimento. Não autoriza nem executa manutenção."""
from dataclasses import dataclass
from datetime import date, timedelta
from calendar import monthrange
import hashlib


@dataclass(frozen=True)
class Plan:
    id: str
    asset: str
    revision: str
    anchor: date
    cadence: str
    approved: bool = False


WEEKS = {"01W": 1, "04W": 4, "12W": 12, "24W": 24, "26W": 26, "52W": 52}


def due(plan, through, limit=1000):
    """Retorna propostas desde a âncora até a data inclusiva."""
    if not plan.approved:
        return []
    if not all((plan.id, plan.asset, plan.revision)) or limit < 1:
        raise ValueError("Plano incompleto")
    if plan.cadence not in {*WEEKS, "DAILY", "MONTH"}:
        raise ValueError("Periodicidade inválida")
    result = []
    n = 0
    while True:
        if plan.cadence == "MONTH":
            month = plan.anchor.year * 12 + plan.anchor.month - 1 + n
            year, m = divmod(month, 12)
            if year > 9999:
                break
            day = date(year, m + 1, min(plan.anchor.day, monthrange(year, m + 1)[1]))
        else:
            try:
                day = plan.anchor + timedelta(days=n * (7 * WEEKS[plan.cadence] if plan.cadence in WEEKS else 1))
            except OverflowError:
                break
        if day > through:
            break
        if len(result) >= limit:
            raise ValueError("Limite de propostas excedido")
        key = hashlib.sha256(repr((plan.id, plan.asset, day.isoformat())).encode()).hexdigest()
        result.append(dict(id=key, plan=plan.id, asset=plan.asset,
                           revision=plan.revision, due=day.isoformat(), state="PENDENTE"))
        n += 1
    return result
