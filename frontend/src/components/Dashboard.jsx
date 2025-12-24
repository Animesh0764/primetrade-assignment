import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [investments, setInvestments] = useState([]);
    const [marketData, setMarketData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        stockName: '',
        amountInvested: '',
        quantity: '',
        purchaseDate: ''
    });
    const [editId, setEditId] = useState(null);

    const config = {
        headers: {
            Authorization: `Bearer ${user.token}`,
        },
    };

    const fetchData = async () => {
        try {
            const [invRes, mktRes] = await Promise.all([
                axios.get('/api/investments', config),
                axios.get('/api/investments/market')
            ]);
            setInvestments(invRes.data);
            setMarketData(mktRes.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await axios.put(`/api/investments/${editId}`, formData, config);
            } else {
                await axios.post('/api/investments', formData, config);
            }
            setFormData({ stockName: '', amountInvested: '', quantity: '', purchaseDate: '' });
            setEditId(null);
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving investment');
        }
    };

    const handleEdit = (inv) => {
        setEditId(inv._id);
        setFormData({
            stockName: inv.stockName,
            amountInvested: inv.amountInvested,
            quantity: inv.quantity,
            purchaseDate: inv.purchaseDate.split('T')[0]
        });
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/api/investments/${id}`, config);
            fetchData();
        } catch (error) {
            alert('Error deleting');
        }
    };

    if (loading) return <div className="container">Loading dashboard...</div>;

    return (
        <div className="container">
            <header className="flex justify-between mb-4" style={{ padding: '1rem 0' }}>
                <h1 className="text-xl">Hi {user.name}</h1>
                <button onClick={logout} className="btn btn-danger">Logout</button>
            </header>

            {marketData && (
                <div className="card mb-4">
                    <h2 className="text-xl mb-4">Market Ticker</h2>
                    <div className="flex" style={{ flexWrap: 'wrap' }}>
                        <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.5rem' }}>
                            <strong>Nifty50</strong>: {marketData.nifty50.price} <span style={{ color: 'green' }}>{marketData.nifty50.change}</span>
                        </div>
                        <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.5rem' }}>
                            <strong>Sensex</strong>: {marketData.sensex.price} <span style={{ color: 'green' }}>{marketData.sensex.change}</span>
                        </div>
                        <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.5rem' }}>
                            <strong>Gold</strong>: ₹{marketData.gold.price}/{marketData.gold.unit}
                        </div>
                    </div>
                </div>
            )}

            <div className="card">
                <h2 className="text-xl mb-4">{editId ? 'Edit Investment' : 'Add Investment'}</h2>
                <form onSubmit={handleSubmit} className="flex" style={{ flexWrap: 'wrap', alignItems: 'flex-end' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <label>Stock Name</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.stockName}
                            onChange={e => setFormData({ ...formData, stockName: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ flex: 1, minWidth: '150px' }}>
                        <label>Amount Invested</label>
                        <input
                            type="number"
                            className="input"
                            value={formData.amountInvested}
                            onChange={e => setFormData({ ...formData, amountInvested: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ flex: 1, minWidth: '100px' }}>
                        <label>Quantity</label>
                        <input
                            type="number"
                            className="input"
                            value={formData.quantity}
                            onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ flex: 1, minWidth: '150px' }}>
                        <label>Purchase Date</label>
                        <input
                            type="date"
                            className="input"
                            value={formData.purchaseDate}
                            onChange={e => setFormData({ ...formData, purchaseDate: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn" style={{ marginBottom: '1rem' }}>
                        {editId ? 'Update' : 'Add'}
                    </button>
                    {editId && (
                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => { setEditId(null); setFormData({ stockName: '', amountInvested: '', quantity: '', purchaseDate: '' }); }}
                            style={{ marginBottom: '1rem' }}
                        >
                            Cancel
                        </button>
                    )}
                </form>
            </div>

            <div className="card">
                <h2 className="text-xl mb-4">Your Investments</h2>
                <div style={{ overflowX: 'auto' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Stock</th>
                                <th>Quantity</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {investments.map(inv => (
                                <tr key={inv._id}>
                                    <td>{inv.stockName}</td>
                                    <td>{inv.quantity}</td>
                                    <td>₹{inv.amountInvested}</td>
                                    <td>{new Date(inv.purchaseDate).toLocaleDateString()}</td>
                                    <td>
                                        <button className="btn" style={{ padding: '0.25rem 0.5rem', marginRight: '0.5rem' }} onClick={() => handleEdit(inv)}>Edit</button>
                                        <button className="btn btn-danger" style={{ padding: '0.25rem 0.5rem' }} onClick={() => handleDelete(inv._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {investments.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center' }}>No investments found. Add one above!</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
