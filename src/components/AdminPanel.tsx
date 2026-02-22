import React, { useState, useEffect, FC } from 'react';
import { Product } from '../data/products';
import { getProducts, saveProducts, resetToDefaults } from '../data/store';
import { X, Plus, Pencil, Trash2, Eye, EyeOff, RotateCcw, Lock, ShieldCheck } from 'lucide-react';

// ─── change this to whatever password you want ───────────────────
const ADMIN_PASSWORD = 'vinc2024';
// ─────────────────────────────────────────────────────────────────

interface AdminPanelProps {
    onProductsChange: () => void;
}

const emptyProduct = (): Omit<Product, 'id'> => ({
    title: '',
    price: '',
    image: '',
    vendor: '',
    handle: '',
    category: 'Jordan 4',
    available: true,
});

const CATEGORIES = ['Jordan 4', 'Jordan 1', 'Yeezy', 'Dunk', 'Nike', 'Luxury', 'Other'];

const AdminPanel: FC<AdminPanelProps> = ({ onProductsChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [passwordError, setPasswordError] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editFields, setEditFields] = useState<Partial<Product>>({});
    const [isAdding, setIsAdding] = useState(false);
    const [newProduct, setNewProduct] = useState(emptyProduct());
    const [confirmReset, setConfirmReset] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // detect ?admin=true in URL
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('admin') === 'true') {
            setIsOpen(true);
        }
    }, []);

    // load products when panel opens
    useEffect(() => {
        if (isOpen && isAuthenticated) {
            setProducts(getProducts());
        }
    }, [isOpen, isAuthenticated]);

    const handleLogin = () => {
        if (passwordInput === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setPasswordError(false);
            setPasswordInput('');
            setProducts(getProducts());
        } else {
            setPasswordError(true);
        }
    };

    const persist = (updated: Product[]) => {
        saveProducts(updated);
        setProducts(updated);
        onProductsChange();
    };

    const toggleAvailability = (id: string) => {
        const updated = products.map(p =>
            p.id === id ? { ...p, available: !p.available } : p
        );
        persist(updated);
    };

    const deleteProduct = (id: string) => {
        if (!window.confirm('Permanently delete this sneaker?')) return;
        persist(products.filter(p => p.id !== id));
    };

    const startEdit = (product: Product) => {
        setEditingId(product.id);
        setEditFields({ ...product });
    };

    const saveEdit = () => {
        if (!editingId) return;
        const updated = products.map(p =>
            p.id === editingId ? { ...p, ...editFields } : p
        );
        persist(updated);
        setEditingId(null);
        setEditFields({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditFields({});
    };

    const handleAddProduct = () => {
        if (!newProduct.title.trim() || !newProduct.price.trim()) return;
        const product: Product = {
            ...newProduct,
            id: Date.now().toString(),
            handle: newProduct.title.toLowerCase().replace(/\s+/g, '-'),
        };
        persist([...products, product]);
        setNewProduct(emptyProduct());
        setIsAdding(false);
    };

    const handleReset = () => {
        if (!confirmReset) {
            setConfirmReset(true);
            return;
        }
        persist(resetToDefaults());
        setConfirmReset(false);
    };

    const filtered = products.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (!isOpen) return null;

    const panelStyle: React.CSSProperties = {
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
    };
    const boxStyle: React.CSSProperties = {
        background: '#0f0f0f', color: 'white', borderRadius: '12px',
        width: '100%', maxWidth: '880px', maxHeight: '90vh',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.1)',
    };
    const headerStyle: React.CSSProperties = {
        padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
    };
    const inputStyle: React.CSSProperties = {
        background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '6px', color: 'white', padding: '8px 12px',
        fontSize: '13px', width: '100%', outline: 'none',
    };
    const btnStyle = (variant: 'primary' | 'ghost' | 'danger' | 'success' = 'ghost'): React.CSSProperties => ({
        border: 'none', borderRadius: '6px', cursor: 'pointer',
        padding: '7px 14px', fontSize: '12px', fontWeight: 600,
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        transition: 'opacity 0.15s',
        background: variant === 'primary' ? 'white'
            : variant === 'danger' ? '#ef4444'
                : variant === 'success' ? '#25D366'
                    : 'rgba(255,255,255,0.1)',
        color: variant === 'primary' ? 'black' : 'white',
    });

    return (
        <div style={panelStyle} onClick={e => { if (e.target === e.currentTarget) setIsOpen(false); }}>
            <div style={boxStyle}>
                {/* Header */}
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <ShieldCheck size={20} color="#25D366" />
                        <span style={{ fontWeight: 700, fontSize: '16px', letterSpacing: '-0.01em' }}>Admin Panel</span>
                        <span style={{ fontSize: '11px', color: '#666', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: '20px' }}>VInc Sneakers</span>
                    </div>
                    <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <X size={20} />
                    </button>
                </div>

                {/* Auth gate */}
                {!isAuthenticated ? (
                    <div style={{ padding: '60px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                        <Lock size={36} color="#555" />
                        <p style={{ color: '#aaa', fontSize: '14px' }}>Enter admin password to continue</p>
                        <div style={{ display: 'flex', gap: '10px', width: '100%', maxWidth: '340px' }}>
                            <input
                                type="password"
                                placeholder="Password"
                                value={passwordInput}
                                onChange={e => setPasswordInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                                style={{ ...inputStyle, flex: 1 }}
                                autoFocus
                            />
                            <button onClick={handleLogin} style={btnStyle('primary')}>Unlock</button>
                        </div>
                        {passwordError && <p style={{ color: '#ef4444', fontSize: '13px' }}>Incorrect password</p>}
                    </div>
                ) : (
                    <>
                        {/* Toolbar */}
                        <div style={{ padding: '14px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0, flexWrap: 'wrap' }}>
                            <input
                                placeholder="Search sneakers..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                style={{ ...inputStyle, flex: 1, minWidth: '160px' }}
                            />
                            <button onClick={() => setIsAdding(v => !v)} style={btnStyle('success')}>
                                <Plus size={14} /> Add Sneaker
                            </button>
                            <button
                                onClick={handleReset}
                                style={{ ...btnStyle('danger'), background: confirmReset ? '#dc2626' : 'rgba(255,255,255,0.1)' }}
                                title="Reset all products to default list"
                            >
                                <RotateCcw size={14} />
                                {confirmReset ? 'Confirm Reset?' : 'Reset to Defaults'}
                            </button>
                            {confirmReset && (
                                <button onClick={() => setConfirmReset(false)} style={btnStyle()}>Cancel</button>
                            )}
                        </div>

                        {/* Add new product form */}
                        {isAdding && (
                            <div style={{ padding: '16px 24px', background: 'rgba(37,211,102,0.06)', borderBottom: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }}>
                                <p style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px', color: '#25D366' }}>New Sneaker</p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    <input placeholder="Title *" value={newProduct.title} onChange={e => setNewProduct(p => ({ ...p, title: e.target.value }))} style={inputStyle} />
                                    <input placeholder="Price (e.g. 1499.99) *" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} style={inputStyle} />
                                    <input placeholder="Image URL" value={newProduct.image} onChange={e => setNewProduct(p => ({ ...p, image: e.target.value }))} style={inputStyle} />
                                    <input placeholder="Vendor" value={newProduct.vendor} onChange={e => setNewProduct(p => ({ ...p, vendor: e.target.value }))} style={inputStyle} />
                                    <select value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                                    <button onClick={handleAddProduct} style={btnStyle('primary')}>Add to Catalogue</button>
                                    <button onClick={() => { setIsAdding(false); setNewProduct(emptyProduct()); }} style={btnStyle()}>Cancel</button>
                                </div>
                            </div>
                        )}

                        {/* Product list */}
                        <div style={{ overflowY: 'auto', flex: 1 }}>
                            <div style={{ fontSize: '11px', color: '#555', padding: '10px 24px 4px' }}>
                                {filtered.length} sneaker{filtered.length !== 1 ? 's' : ''} · {products.filter(p => p.available).length} visible
                            </div>
                            {filtered.map(product => (
                                <div key={product.id} style={{
                                    display: 'flex', alignItems: 'center', gap: '14px',
                                    padding: '12px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)',
                                    opacity: product.available ? 1 : 0.45,
                                    transition: 'opacity 0.2s',
                                }}>
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        style={{ width: '52px', height: '52px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0, background: '#222' }}
                                        onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                                    />

                                    {editingId === product.id ? (
                                        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                            <input value={editFields.title || ''} onChange={e => setEditFields(f => ({ ...f, title: e.target.value }))} placeholder="Title" style={inputStyle} />
                                            <input value={editFields.price || ''} onChange={e => setEditFields(f => ({ ...f, price: e.target.value }))} placeholder="Price" style={inputStyle} />
                                            <input value={editFields.image || ''} onChange={e => setEditFields(f => ({ ...f, image: e.target.value }))} placeholder="Image URL" style={inputStyle} />
                                            <input value={editFields.vendor || ''} onChange={e => setEditFields(f => ({ ...f, vendor: e.target.value }))} placeholder="Vendor" style={inputStyle} />
                                            <select value={editFields.category || 'Other'} onChange={e => setEditFields(f => ({ ...f, category: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
                                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                    ) : (
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.title}</div>
                                            <div style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>
                                                R {product.price} · {product.category} · {product.vendor}
                                            </div>
                                        </div>
                                    )}

                                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                                        {editingId === product.id ? (
                                            <>
                                                <button onClick={saveEdit} style={btnStyle('primary')}>Save</button>
                                                <button onClick={cancelEdit} style={btnStyle()}>Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button onClick={() => toggleAvailability(product.id)} title={product.available ? 'Hide from catalogue' : 'Show in catalogue'} style={btnStyle()}>
                                                    {product.available ? <Eye size={14} /> : <EyeOff size={14} />}
                                                </button>
                                                <button onClick={() => startEdit(product)} title="Edit" style={btnStyle()}>
                                                    <Pencil size={14} />
                                                </button>
                                                <button onClick={() => deleteProduct(product.id)} title="Delete permanently" style={btnStyle('danger')}>
                                                    <Trash2 size={14} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;
