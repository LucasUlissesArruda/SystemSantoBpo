import { memo, useState } from 'react';
import { Card, Row, Col, Input, Button } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ExpenseItem } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { parseBRL, formatBRL } from '../../utils/masks';

let idCounter = 0;
const newId = () => `exp-${Date.now()}-${idCounter++}`;

interface Props {
  title: string;
  items: ExpenseItem[];
  onChange: (items: ExpenseItem[]) => void;
  color: string;
}

function ExpenseListCard({ title, items, onChange, color }: Props) {
  // Strings locais para digitação fluida dos valores
  const [valStrs, setValStrs] = useState<Record<string, string>>({});

  const getValStr = (id: string, fallback: number) =>
    valStrs[id] ?? (fallback ? formatBRL(fallback) : '');

  const total = items.reduce((a, b) => a + (b.value || 0), 0);

  const handleDescChange = (id: string, desc: string) => {
    onChange(items.map(i => i.id === id ? { ...i, description: desc } : i));
  };

  const handleValChange = (id: string, raw: string) => {
    setValStrs(prev => ({ ...prev, [id]: raw }));
    const parsed = parseBRL(raw);
    onChange(items.map(i => i.id === id ? { ...i, value: parsed } : i));
  };

  const handleValBlur = (id: string) => {
    const v = parseBRL(getValStr(id, 0));
    if (v > 0) setValStrs(prev => ({ ...prev, [id]: formatBRL(v) }));
  };

  const addItem = () => {
    onChange([...items, { id: newId(), description: '', value: 0 }]);
  };

  const removeItem = (id: string) => {
    onChange(items.filter(i => i.id !== id));
    setValStrs(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <Card
      size="small"
      title={<span style={{ color }}>{title}</span>}
      extra={<span style={{ fontWeight: 700 }}>{formatCurrency(total)}</span>}
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      styles={{ header: { borderBottom: '1px solid var(--border)' } }}
    >
      {items.length === 0 && (
        <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '12px 0' }}>
          Nenhum item cadastrado. Clique em "Adicionar" para começar.
        </div>
      )}
      {items.map(item => (
        <Row key={item.id} gutter={8} style={{ marginBottom: 8 }}>
          <Col flex="1">
            <Input
              value={item.description}
              placeholder="Descrição da despesa"
              onChange={e => handleDescChange(item.id, e.target.value)}
            />
          </Col>
          <Col flex="160px">
            <Input
              value={getValStr(item.id, item.value)}
              style={{ width: '100%' }}
              placeholder="0,00"
              prefix="R$"
              onChange={e => handleValChange(item.id, e.target.value)}
              onBlur={() => handleValBlur(item.id)}
            />
          </Col>
          <Col>
            <Button icon={<DeleteOutlined />} danger onClick={() => removeItem(item.id)} />
          </Col>
        </Row>
      ))}
      <Button
        type="dashed"
        block
        icon={<PlusOutlined />}
        onClick={addItem}
        style={{ marginTop: 8 }}
      >
        Adicionar
      </Button>
    </Card>
  );
}

export default memo(ExpenseListCard);
