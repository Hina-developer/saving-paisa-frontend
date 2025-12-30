// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import Layout from '../components/Layout';
// import { Wallet, CheckCircle, AlertCircle } from 'lucide-react';

// interface WithdrawRequest {
//   id: number;
//   amount: number;
//   method: string;
//   accountNumber: string;
//   status: 'pending' | 'approved' | 'rejected';
//   date: string;
// }

// const dummyRequests: WithdrawRequest[] = [
//   { id: 1, amount: 500, method: 'JazzCash', accountNumber: '03XX-XXXXXXX', status: 'approved', date: '2024-01-15' },
//   { id: 2, amount: 300, method: 'EasyPaisa', accountNumber: '03XX-XXXXXXX', status: 'pending', date: '2024-01-18' },
// ];

// const Withdraw: React.FC = () => {
//   const { user, updateBalance } = useAuth();
//   const [amount, setAmount] = useState('');
//   const [method, setMethod] = useState('JazzCash');
//   const [accountNumber, setAccountNumber] = useState('');
//   const [accountName, setAccountName] = useState('');
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState(false);
//   const [requests, setRequests] = useState<WithdrawRequest[]>(dummyRequests);

//   if (!user) return null;

//   const minWithdraw = 500;

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     setSuccess(false);

//     const withdrawAmount = Number(amount);

//     if (withdrawAmount < minWithdraw) {
//       setError(`Minimum withdrawal amount is ${minWithdraw} PKR`);
//       return;
//     }

//     if (withdrawAmount > user.balance) {
//       setError('Insufficient balance');
//       return;
//     }

//     const newRequest: WithdrawRequest = {
//       id: requests.length + 1,
//       amount: withdrawAmount,
//       method,
//       accountNumber,
//       status: 'pending',
//       date: new Date().toISOString().split('T')[0],
//     };

//     setRequests([newRequest, ...requests]);
//     setSuccess(true);
//     setAmount('');
//     setAccountNumber('');
//     setAccountName('');

//     setTimeout(() => {
//       setSuccess(false);
//     }, 3000);
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'approved':
//         return '#10b981';
//       case 'pending':
//         return '#f59e0b';
//       case 'rejected':
//         return '#ef4444';
//       default:
//         return '#666';
//     }
//   };

//   const getStatusBgColor = (status: string) => {
//     switch (status) {
//       case 'approved':
//         return '#d1fae5';
//       case 'pending':
//         return '#fef3c7';
//       case 'rejected':
//         return '#fee2e2';
//       default:
//         return '#f3f4f6';
//     }
//   };

//   return (
//     <Layout>
//       <div style={{ paddingBottom: '80px' }}>
//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '2rem',
//           marginBottom: '1.5rem',
//           boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//         }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
//             <Wallet size={28} style={{ color: '#667eea' }} />
//             <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', margin: 0 }}>
//               Withdraw Funds
//             </h2>
//           </div>
//           <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>
//             Request withdrawal to your JazzCash or EasyPaisa account
//           </p>
//         </div>

//         <div style={{
//           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//           color: 'white',
//           padding: '1.5rem',
//           borderRadius: '12px',
//           marginBottom: '1.5rem',
//           textAlign: 'center',
//         }}>
//           <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem' }}>
//             Available Balance
//           </div>
//           <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
//             {user.balance.toLocaleString()} PKR
//           </div>
//         </div>

//         {success && (
//           <div style={{
//             background: 'white',
//             borderRadius: '12px',
//             padding: '1.5rem',
//             marginBottom: '1.5rem',
//             boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '1rem',
//             border: '2px solid #10b981',
//           }}>
//             <CheckCircle size={32} style={{ color: '#10b981', flexShrink: 0 }} />
//             <div>
//               <p style={{ margin: 0, fontWeight: '600', color: '#333', fontSize: '1rem' }}>
//                 Withdrawal Request Submitted!
//               </p>
//               <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.9rem' }}>
//                 Your request is being processed. You will receive payment within 24-48 hours.
//               </p>
//             </div>
//           </div>
//         )}

//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '2rem',
//           marginBottom: '1.5rem',
//           boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//         }}>
//           <h3 style={{
//             fontSize: '1.25rem',
//             fontWeight: 'bold',
//             color: '#333',
//             marginBottom: '1.5rem',
//           }}>
//             New Withdrawal Request
//           </h3>

//           <div style={{
//             background: '#fef3c7',
//             padding: '1rem',
//             borderRadius: '8px',
//             marginBottom: '1.5rem',
//             border: '1px solid #f59e0b',
//           }}>
//             <p style={{ margin: 0, color: '#92400e', fontSize: '0.9rem' }}>
//               <strong>Note:</strong> Minimum withdrawal amount is {minWithdraw} PKR. Processing time: 24-48 hours.
//             </p>
//           </div>

//           <form onSubmit={handleSubmit}>
//             <div style={{ marginBottom: '1.5rem' }}>
//               <label style={{
//                 display: 'block',
//                 marginBottom: '0.5rem',
//                 color: '#333',
//                 fontWeight: '500',
//               }}>
//                 Withdrawal Method
//               </label>
//               <select
//                 value={method}
//                 onChange={(e) => setMethod(e.target.value)}
//                 style={{
//                   width: '100%',
//                   padding: '0.75rem',
//                   border: '2px solid #e5e7eb',
//                   borderRadius: '8px',
//                   fontSize: '1rem',
//                   outline: 'none',
//                   cursor: 'pointer',
//                 }}
//               >
//                 <option value="JazzCash">JazzCash</option>
//                 <option value="EasyPaisa">EasyPaisa</option>
//               </select>
//             </div>

//             <div style={{ marginBottom: '1.5rem' }}>
//               <label style={{
//                 display: 'block',
//                 marginBottom: '0.5rem',
//                 color: '#333',
//                 fontWeight: '500',
//               }}>
//                 Account Number
//               </label>
//               <input
//                 type="text"
//                 value={accountNumber}
//                 onChange={(e) => setAccountNumber(e.target.value)}
//                 placeholder="03XX-XXXXXXX"
//                 required
//                 style={{
//                   width: '100%',
//                   padding: '0.75rem',
//                   border: '2px solid #e5e7eb',
//                   borderRadius: '8px',
//                   fontSize: '1rem',
//                   outline: 'none',
//                 }}
//               />
//             </div>

//             <div style={{ marginBottom: '1.5rem' }}>
//               <label style={{
//                 display: 'block',
//                 marginBottom: '0.5rem',
//                 color: '#333',
//                 fontWeight: '500',
//               }}>
//                 Account Name
//               </label>
//               <input
//                 type="text"
//                 value={accountName}
//                 onChange={(e) => setAccountName(e.target.value)}
//                 placeholder="Account holder name"
//                 required
//                 style={{
//                   width: '100%',
//                   padding: '0.75rem',
//                   border: '2px solid #e5e7eb',
//                   borderRadius: '8px',
//                   fontSize: '1rem',
//                   outline: 'none',
//                 }}
//               />
//             </div>

//             <div style={{ marginBottom: '1.5rem' }}>
//               <label style={{
//                 display: 'block',
//                 marginBottom: '0.5rem',
//                 color: '#333',
//                 fontWeight: '500',
//               }}>
//                 Amount (PKR)
//               </label>
//               <input
//                 type="number"
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//                 placeholder={`Minimum ${minWithdraw} PKR`}
//                 required
//                 min={minWithdraw}
//                 max={user.balance}
//                 style={{
//                   width: '100%',
//                   padding: '0.75rem',
//                   border: '2px solid #e5e7eb',
//                   borderRadius: '8px',
//                   fontSize: '1rem',
//                   outline: 'none',
//                 }}
//               />
//             </div>

//             {error && (
//               <div style={{
//                 background: '#fee2e2',
//                 color: '#dc2626',
//                 padding: '0.75rem',
//                 borderRadius: '8px',
//                 marginBottom: '1rem',
//                 fontSize: '0.9rem',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '0.5rem',
//               }}>
//                 <AlertCircle size={18} />
//                 {error}
//               </div>
//             )}

//             <button
//               type="submit"
//               style={{
//                 width: '100%',
//                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                 color: 'white',
//                 border: 'none',
//                 padding: '1rem',
//                 borderRadius: '8px',
//                 fontSize: '1rem',
//                 fontWeight: '600',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 gap: '0.5rem',
//               }}
//             >
//               <Wallet size={20} />
//               Submit Withdrawal Request
//             </button>
//           </form>
//         </div>

//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '2rem',
//           boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//         }}>
//           <h3 style={{
//             fontSize: '1.25rem',
//             fontWeight: 'bold',
//             color: '#333',
//             marginBottom: '1.5rem',
//           }}>
//             Withdrawal History
//           </h3>

//           {requests.length > 0 ? (
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
//               {requests.map((request) => (
//                 <div
//                   key={request.id}
//                   style={{
//                     padding: '1.25rem',
//                     background: '#f9fafb',
//                     borderRadius: '8px',
//                     borderLeft: `4px solid ${getStatusColor(request.status)}`,
//                   }}
//                 >
//                   <div style={{
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'start',
//                     marginBottom: '0.75rem',
//                   }}>
//                     <div>
//                       <p style={{
//                         margin: 0,
//                         fontWeight: 'bold',
//                         fontSize: '1.1rem',
//                         color: '#333',
//                       }}>
//                         {request.amount.toLocaleString()} PKR
//                       </p>
//                       <p style={{
//                         margin: '0.25rem 0 0 0',
//                         color: '#666',
//                         fontSize: '0.85rem',
//                       }}>
//                         {request.method} - {request.accountNumber}
//                       </p>
//                     </div>
//                     <span style={{
//                       padding: '0.375rem 0.75rem',
//                       background: getStatusBgColor(request.status),
//                       color: getStatusColor(request.status),
//                       borderRadius: '6px',
//                       fontSize: '0.85rem',
//                       fontWeight: '600',
//                       textTransform: 'capitalize',
//                     }}>
//                       {request.status}
//                     </span>
//                   </div>
//                   <p style={{
//                     margin: 0,
//                     color: '#999',
//                     fontSize: '0.8rem',
//                   }}>
//                     Requested on: {new Date(request.date).toLocaleDateString()}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>
//               No withdrawal requests yet
//             </p>
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Withdraw;
