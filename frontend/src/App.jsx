import { useEffect, useState } from 'react'
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  InputAdornment,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
} from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded'
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded'
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded'
import DirectionsCarRoundedIcon from '@mui/icons-material/DirectionsCarRounded'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import ManageSearchRoundedIcon from '@mui/icons-material/ManageSearchRounded'
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'
const PAGE_SIZE = 15
const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

const resources = [
  {
    key: 'brand',
    label: 'Brands',
    singular: 'Brand',
    path: '/api/brand',
    icon: BadgeRoundedIcon,
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'country', label: 'Country' },
    ],
    columns: ['id', 'name', 'country'],
  },
  {
    key: 'model',
    label: 'Models',
    singular: 'Model',
    path: '/api/model',
    icon: MenuBookRoundedIcon,
    fields: [{ name: 'name', label: 'Name', required: true }],
    columns: ['id', 'name'],
  },
  {
    key: 'dealership',
    label: 'Dealerships',
    singular: 'Dealership',
    path: '/api/dealership',
    icon: BusinessRoundedIcon,
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'cnpj', label: 'CNPJ' },
    ],
    columns: ['id', 'name', 'cnpj'],
  },
  {
    key: 'car',
    label: 'Vehicles',
    singular: 'Vehicle',
    path: '/api/car',
    icon: DirectionsCarRoundedIcon,
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'color', label: 'Color' },
      { name: 'power', label: 'Power', type: 'number' },
      { name: 'door', label: 'Doors', type: 'number' },
      { name: 'manufacturing', label: 'Manufacturing year', type: 'number' },
      { name: 'plate', label: 'License plate' },
      { name: 'brandId', label: 'Brand ID', type: 'number', required: true },
      { name: 'modelId', label: 'Model ID', type: 'number', required: true },
      { name: 'dealershipId', label: 'Dealership ID', type: 'number', required: true },
    ],
    columns: ['id', 'name', 'color', 'manufacturing', 'plate'],
  },
  {
    key: 'ad',
    label: 'Ads',
    singular: 'Ad',
    path: '/api/ad',
    icon: LocalOfferOutlinedIcon,
    fields: [
      { name: 'carId', label: 'Vehicle ID', type: 'number', required: true },
      { name: 'description', label: 'Description', multiline: true },
      { name: 'price', label: 'Price', type: 'number', required: true },
      { name: 'userId', label: 'User ID', type: 'number' },
    ],
    columns: ['id', 'car', 'description', 'price'],
  },
  {
    key: 'order',
    label: 'Orders',
    singular: 'Order',
    path: '/api/order',
    icon: ShoppingBagOutlinedIcon,
    fields: [{ name: 'adId', label: 'Ad ID', type: 'number', required: true }],
    columns: ['id', 'car', 'buyer', 'seller', 'orderDate', 'status', 'totalPrice'],
    canUpdate: false,
  },
]

async function request(path, { token, ...options } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    const requestError = new Error(body?.errorMessage || body?.message || body?.error || `Request failed with status ${response.status}`)
    requestError.status = response.status
    throw requestError
  }
  return body
}

function getRows(result) {
  if (Array.isArray(result)) return result
  if (Array.isArray(result?.content)) return result.content
  if (Array.isArray(result?.data)) return result.data
  return result ? [result] : []
}

async function fetchOverviewData(token) {
  const results = await Promise.all(
    resources.map(async (resource) => {
      try {
        const result = await request(`${resource.path}/get-all?page=0&size=100`, { token })
        return [resource.key, getRows(result)]
      } catch (error) {
        return [resource.key, null, error]
      }
    }),
  )
  return {
    rows: Object.fromEntries(results.filter(([, rows]) => rows !== null)),
    error: results.find(([, rows]) => rows === null)?.[2],
  }
}

function formatLabel(value) {
  return value
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (letter) => letter.toUpperCase())
}

function formatCell(value, field) {
  if (value == null || value === '') return '—'
  if (field === 'orderDate' && typeof value === 'string') {
    const date = new Date(value)
    if (!Number.isNaN(date.getTime())) return dateTimeFormatter.format(date)
  }
  if (typeof value === 'object') return value.name || value.id || JSON.stringify(value)
  return String(value)
}

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('vehicle-api-token'))
  const [accountLabel, setAccountLabel] = useState(() => localStorage.getItem('vehicle-api-account') || '')
  const [activeKey, setActiveKey] = useState('overview')
  const [rowsByResource, setRowsByResource] = useState({})
  const [currentPage, setCurrentPage] = useState(0)
  const [pageInfo, setPageInfo] = useState({ page: 0, totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('vehicle-api-token')))
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [dialog, setDialog] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteConfirmed, setDeleteConfirmed] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [form, setForm] = useState({})
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ username: '', email: '', password: '' })

  const activeResource = resources.find((resource) => resource.key === activeKey)
  const activeRows = activeResource ? rowsByResource[activeResource.key] || [] : []

  async function loadResource(resource, authToken = token, pageIndex = currentPage) {
    setLoading(true)
    setError('')
    try {
      const result = await request(`${resource.path}/get-all?page=${pageIndex}&size=${PAGE_SIZE}`, { token: authToken })
      const rows = getRows(result)
      setRowsByResource((current) => ({ ...current, [resource.key]: rows }))
      setCurrentPage(result?.page ?? pageIndex)
      setPageInfo({
        page: result?.page ?? pageIndex,
        totalPages: result?.totalPages ?? (rows.length ? 1 : 0),
        totalElements: result?.totalElements ?? rows.length,
      })
    } catch (requestError) {
      if (requestError.status === 401) {
        setDeleteTarget(null)
        handleLogout()
        setError('Your session expired. Sign in again to continue.')
      } else {
        setError(requestError.message)
      }
    } finally {
      setLoading(false)
    }
  }

  async function loadOverview(authToken = token) {
    setLoading(true)
    setError('')
    try {
      const { rows, error: requestError } = await fetchOverviewData(authToken)
      setRowsByResource((current) => ({ ...current, ...rows }))
      if (requestError) setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!token) return
    let isCurrent = true

    async function loadInitialOverview() {
      const { rows, error: requestError } = await fetchOverviewData(token)
      if (!isCurrent) return
      setRowsByResource((current) => ({ ...current, ...rows }))
      if (requestError) setError(requestError.message)
      setLoading(false)
    }

    void loadInitialOverview()
    return () => {
      isCurrent = false
    }
  }, [token])

  function navigateTo(key) {
    setActiveKey(key)
    setSearch('')
    setCurrentPage(0)
    if (!token) return
    const resource = resources.find((item) => item.key === key)
    if (resource) void loadResource(resource, token, 0)
    else void loadOverview()
  }

  function changePage(direction) {
    const nextPage = currentPage + direction
    if (!activeResource || nextPage < 0 || nextPage >= pageInfo.totalPages) return
    setCurrentPage(nextPage)
    void loadResource(activeResource, token, nextPage)
  }

  async function handleAuth(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (authMode === 'register') {
        await request('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify(authForm),
        })
        setNotice('Registration complete. Sign in to continue.')
        setAuthMode('login')
      } else {
        const result = await request('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email: authForm.email, password: authForm.password }),
        })
        const newToken = result?.token || result?.accessToken || result?.jwt || result?.access_token
        if (!newToken) throw new Error('The login response did not include a JWT.')
        localStorage.setItem('vehicle-api-token', newToken)
        localStorage.setItem('vehicle-api-account', authForm.email)
        setAccountLabel(authForm.email)
        setToken(newToken)
        setActiveKey('overview')
        setNotice('Signed in successfully.')
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  function handleLogout() {
    localStorage.removeItem('vehicle-api-token')
    localStorage.removeItem('vehicle-api-account')
    setAccountLabel('')
    setToken(null)
    setRowsByResource({})
    setActiveKey('overview')
  }

  function openForm(mode, record = {}) {
    setForm(
      Object.fromEntries(
        activeResource.fields.map((field) => [field.name, record[field.name] ?? '']),
      ),
    )
    setDialog({ mode, record })
  }

  async function saveRecord(event) {
    event.preventDefault()
    const isEdit = dialog.mode === 'edit'
    const payload = isEdit ? { ...form, id: dialog.record.id } : form
    try {
      await request(`${activeResource.path}/${isEdit ? 'update' : 'create'}`, {
        method: isEdit ? 'PUT' : 'POST',
        token,
        body: JSON.stringify(payload),
      })
      setDialog(null)
      setNotice(`${activeResource.singular} ${isEdit ? 'updated' : 'created'} successfully.`)
      await loadResource(activeResource, token, currentPage)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  function deleteRecord(record) {
    setDeleteError('')
    setDeleteConfirmed(false)
    setDeleteTarget(record)
  }

  async function confirmDeleteRecord() {
    if (!deleteTarget || deleting) return
    if (!deleteConfirmed) {
      setDeleteConfirmed(true)
      return
    }
    setDeleting(true)
    try {
      await request(`${activeResource.path}/delete-with-history?id=${deleteTarget.id}&confirmed=true`, {
        method: 'DELETE',
        token,
      })
      setDeleteTarget(null)
      setDeleteError('')
      setNotice(`${activeResource.singular} and its related records and order history permanently deleted.`)
      await loadOverview()
      await loadResource(activeResource, token, activeRows.length === 1 && currentPage > 0 ? currentPage - 1 : currentPage)
    } catch (requestError) {
      setDeleteError(requestError.status === 401
        ? 'Unable to authenticate this deletion. Sign in again if your session has expired.'
        : requestError.message)
    } finally {
      setDeleting(false)
    }
  }

  async function showDetails(record) {
    try {
      const result = await request(`${activeResource.path}/get-by-id?id=${record.id}`, { token })
      setDialog({ mode: 'details', record: result })
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const visibleRows = activeRows.filter((record) =>
    Object.values(record).some((value) => formatCell(value).toLowerCase().includes(search.toLowerCase())),
  )
  const totalRecords = resources.reduce(
    (total, resource) => total + (rowsByResource[resource.key]?.length || 0),
    0,
  )
  const firstRecord = pageInfo.totalElements ? pageInfo.page * PAGE_SIZE + 1 : 0
  const lastRecord = Math.min(pageInfo.page * PAGE_SIZE + activeRows.length, pageInfo.totalElements)

  if (!token) {
    return (
      <main className="auth-screen">
        <section className="auth-brand">
          <div className="brand-mark"><DirectionsCarRoundedIcon /></div>
          <div>
            <span className="eyebrow">VEHICLE MANAGEMENT</span>
            <h1>Simple control.<br />Keep your business moving.</h1>
          </div>
          <div className="auth-index"><span>01</span><span>Fleet · Sales · Operations</span></div>
        </section>
        <section className="auth-panel">
          <div className="auth-heading">
            <span className="eyebrow">PLATFORM ACCESS</span>
            <h2>{authMode === 'login' ? 'Welcome back' : 'Create an account'}</h2>
            <p>{authMode === 'login' ? 'Sign in to manage your operation.' : 'Register to access the platform.'}</p>
          </div>
          <form onSubmit={handleAuth} className="auth-form">
            {authMode === 'register' && (
              <TextField
                label="Username"
                autoComplete="username"
                value={authForm.username}
                onChange={(event) => setAuthForm({ ...authForm, username: event.target.value })}
                required
                fullWidth
              />
            )}
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              value={authForm.email}
              onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })}
              required
              fullWidth
            />
            <TextField
              label="Password"
              type="password"
              autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
              value={authForm.password}
              onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })}
              required
              fullWidth
            />
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained" size="large" disabled={loading} endIcon={<ArrowOutwardRoundedIcon />}>
              {loading ? 'Please wait...' : authMode === 'login' ? 'Sign in' : 'Create account'}
            </Button>
          </form>
          <button
            className="auth-switch"
            type="button"
            onClick={() => {
              setError('')
              setAuthMode(authMode === 'login' ? 'register' : 'login')
            }}
          >
            {authMode === 'login' ? 'New here? Create an account' : 'Already have an account? Sign in'}
          </button>
        </section>
      </main>
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="sidebar-brand" href="#overview" onClick={() => navigateTo('overview')}>
          <span className="brand-mark"><DirectionsCarRoundedIcon /></span>
          <span><strong>VEHICLE</strong><small>MANAGEMENT</small></span>
        </a>
        <nav className="side-nav" aria-label="Main navigation">
          <button className={`nav-item ${activeKey === 'overview' ? 'selected' : ''}`} onClick={() => navigateTo('overview')}>
            <Inventory2OutlinedIcon /><span>Overview</span>
          </button>
          <span className="nav-caption nav-section-label">RECORDS</span>
          {resources.map((resource) => {
            const ResourceIcon = resource.icon
            return (
              <button
                className={`nav-item ${activeKey === resource.key ? 'selected' : ''}`}
                key={resource.key}
                onClick={() => {
                  navigateTo(resource.key)
                }}
              >
                <ResourceIcon /><span>{resource.label}</span>
                <span className="nav-count">{rowsByResource[resource.key]?.length ?? '·'}</span>
              </button>
            )
          })}
        </nav>
        <div className="sidebar-bottom">
          <button className="profile-row" onClick={handleLogout}>
            <span className="avatar">{accountLabel.slice(0, 1).toUpperCase() || 'U'}</span>
            <span className="profile-copy"><strong>{accountLabel || 'User'}</strong><small>Active session</small></span>
            <Tooltip title="Sign out"><LogoutRoundedIcon className="logout-icon" /></Tooltip>
          </button>
        </div>
      </aside>

      <main className="main-area">
        <div className="page-content">
          {activeKey === 'overview' ? (
            <>
              <section className="page-heading overview-heading">
                <div><span className="eyebrow">OPERATION SUMMARY</span><h1>Overview</h1><p>A quick look at your vehicle business.</p></div>
                <Button variant="outlined" startIcon={<ManageSearchRoundedIcon />} onClick={() => void loadOverview()} disabled={loading}>Refresh data</Button>
              </section>
              {error && <Alert severity="error" onClose={() => setError('')}>{error}</Alert>}
              <section className="metric-grid">
                {[
                  { key: 'car', label: 'Vehicles', icon: DirectionsCarRoundedIcon, tone: 'orange' },
                  { key: 'ad', label: 'Active ads', icon: LocalOfferOutlinedIcon, tone: 'green' },
                  { key: 'brand', label: 'Brands', icon: BadgeRoundedIcon, tone: 'blue' },
                  { key: 'order', label: 'Orders', icon: ShoppingBagOutlinedIcon, tone: 'red' },
                ].map((metric) => {
                  const MetricIcon = metric.icon
                  return (
                    <button className="metric-card" key={metric.key} onClick={() => navigateTo(metric.key)}>
                      <span className={`metric-icon ${metric.tone}`}><MetricIcon /></span>
                      <span className="metric-label">{metric.label}</span>
                      <strong>{rowsByResource[metric.key]?.length ?? (loading ? '...' : '—')}</strong>
                      <span className="metric-foot">records available <ArrowOutwardRoundedIcon /></span>
                    </button>
                  )
                })}
              </section>
              <section className="overview-lower">
                <div className="section-heading"><div><span className="eyebrow">QUICK ACCESS</span><h2>Your records</h2></div><span className="mono-label">{totalRecords} RECORDS LOADED</span></div>
                <div className="resource-grid">
                  {resources.map((resource, index) => {
                    const ResourceIcon = resource.icon
                    return (
                      <button className="resource-link" key={resource.key} onClick={() => navigateTo(resource.key)}>
                        <span className="resource-index">0{index + 1}</span>
                        <span className="resource-symbol"><ResourceIcon /></span>
                        <span className="resource-title">{resource.label}</span>
                        <span className="resource-count">{rowsByResource[resource.key]?.length ?? '—'} records</span>
                        <ArrowOutwardRoundedIcon className="resource-arrow" />
                      </button>
                    )
                  })}
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="page-heading resource-heading">
                <div><span className="eyebrow">DATA MANAGEMENT</span><h1>{activeResource.label}</h1><p>Review and manage your records.</p></div>
                <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => openForm('create')}>New {activeResource.singular.toLowerCase()}</Button>
              </section>
              {error && <Alert severity="error" onClose={() => setError('')}>{error}</Alert>}
              <Paper className="data-panel" elevation={0}>
                <div className="table-toolbar">
                  <div className="table-title"><strong>{activeResource.label}</strong><span>{pageInfo.totalElements} records</span></div>
                  <TextField
                    size="small"
                    placeholder="Search this list"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRoundedIcon fontSize="small" /></InputAdornment> } }}
                    className="search-field"
                  />
                </div>
                {loading ? (
                  <div className="loading-state"><CircularProgress size={28} /><span>Loading records...</span></div>
                ) : visibleRows.length ? (
                  <TableContainer>
                    <Table size="medium" aria-label={`List of ${activeResource.label.toLowerCase()}`}>
                      <TableHead><TableRow>{activeResource.columns.map((column) => <TableCell key={column}>{column === 'car' ? 'Vehicle' : formatLabel(column)}</TableCell>)}<TableCell align="right">Actions</TableCell></TableRow></TableHead>
                      <TableBody>
                        {visibleRows.map((record, index) => (
                          <TableRow hover key={record.id ?? index}>
                            {activeResource.columns.map((column) => <TableCell key={column} className={column === 'id' ? 'id-cell' : ''}>{formatCell(record[column], column)}</TableCell>)}
                            <TableCell align="right" className="action-cell">
                              <Tooltip title="View details"><IconButton size="small" aria-label="View details" onClick={() => showDetails(record)}><VisibilityOutlinedIcon fontSize="small" /></IconButton></Tooltip>
                              {activeResource.canUpdate !== false && <Tooltip title="Edit"><IconButton size="small" aria-label="Edit" onClick={() => openForm('edit', record)}><EditOutlinedIcon fontSize="small" /></IconButton></Tooltip>}
                              <Tooltip title="Delete"><IconButton size="small" aria-label="Delete" onClick={() => deleteRecord(record)}><DeleteOutlineRoundedIcon fontSize="small" /></IconButton></Tooltip>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <div className="empty-state"><span className="empty-icon"><Inventory2OutlinedIcon /></span><strong>{search ? 'No results found' : 'No records yet'}</strong><span>{search ? 'Try another search term.' : `Add the first ${activeResource.singular.toLowerCase()}.`}</span>{!search && <Button startIcon={<AddRoundedIcon />} onClick={() => openForm('create')}>Create record</Button>}</div>
                )}
                <div className="table-footer">
                  <span>Showing {firstRecord}–{lastRecord} of {pageInfo.totalElements}</span>
                  <div className="pagination-controls">
                    <Tooltip title="Previous page"><span><IconButton size="small" aria-label="Previous page" onClick={() => changePage(-1)} disabled={loading || currentPage <= 0}><ArrowBackIosNewRoundedIcon fontSize="small" /></IconButton></span></Tooltip>
                    <span className="pagination-page">{pageInfo.totalPages ? `Page ${currentPage + 1} of ${pageInfo.totalPages}` : 'Page 0 of 0'}</span>
                    <Tooltip title="Next page"><span><IconButton size="small" aria-label="Next page" onClick={() => changePage(1)} disabled={loading || currentPage >= pageInfo.totalPages - 1}><ArrowForwardIosRoundedIcon fontSize="small" /></IconButton></span></Tooltip>
                  </div>
                </div>
              </Paper>
            </>
          )}
        </div>
        <footer className="main-footer"><span>VEHICLE MANAGEMENT API</span></footer>
      </main>

      <Dialog open={Boolean(dialog)} onClose={() => setDialog(null)} fullWidth maxWidth="sm">
        {dialog && (
          <>
            <DialogTitle>{dialog.mode === 'details' ? 'Record details' : `${dialog.mode === 'edit' ? 'Edit' : 'New'} ${activeResource.singular.toLowerCase()}`}</DialogTitle>
            {dialog.mode === 'details' ? (
              <DialogContent dividers>
                <div className="detail-grid">{Object.entries(dialog.record).map(([key, value]) => <div className="detail-item" key={key}><span>{formatLabel(key)}</span><strong>{formatCell(value, key)}</strong></div>)}</div>
              </DialogContent>
            ) : (
              <form onSubmit={saveRecord}>
                <DialogContent dividers>
                  <Stack spacing={2}>
                    {activeResource.fields.map((field) => (
                      <TextField
                        key={field.name}
                        label={field.label}
                        type={field.type || 'text'}
                        value={form[field.name]}
                        onChange={(event) => setForm({ ...form, [field.name]: event.target.value })}
                        required={field.required}
                        multiline={field.multiline}
                        minRows={field.multiline ? 3 : undefined}
                        fullWidth
                      />
                    ))}
                  </Stack>
                </DialogContent>
                <DialogActions>
                  <Button onClick={() => setDialog(null)}>Cancel</Button>
                  <Button type="submit" variant="contained">Save</Button>
                </DialogActions>
              </form>
            )}
            {dialog.mode === 'details' && <DialogActions><Button onClick={() => setDialog(null)}>Close</Button></DialogActions>}
          </>
        )}
      </Dialog>
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => {
          if (!deleting) {
            setDeleteTarget(null)
            setDeleteError('')
          }
        }}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle className="delete-dialog-title">
          <span className="delete-dialog-icon"><DeleteOutlineRoundedIcon /></span>
          {deleteConfirmed ? 'Confirm permanent deletion' : `Delete ${activeResource?.singular.toLowerCase()}?`}
        </DialogTitle>
        <DialogContent>
          {deleteError && <Alert severity="error" sx={{ mb: 2 }}>{deleteError}</Alert>}
          <DialogContentText>
            This will permanently delete <strong>{deleteTarget?.name || deleteTarget?.car?.name || `#${deleteTarget?.id}`}</strong>. This action cannot be undone.
          </DialogContentText>
          <Alert severity={deleteConfirmed ? 'error' : 'warning'} sx={{ mt: 2 }}>
            {['brand', 'model', 'dealership'].includes(activeKey)
              ? 'All linked vehicles, their ads (including inactive ads), and their order history will also be permanently deleted.'
              : activeKey === 'car'
                ? 'All ads for this vehicle (including inactive ads) and their order history will also be permanently deleted.'
                : activeKey === 'ad'
                  ? 'All orders and purchase history linked to this ad will also be permanently deleted. The vehicle will be kept.'
                  : 'This order will be permanently removed from purchase history. The ad and vehicle will be kept.'}
            {deleteConfirmed && ' Confirm again to delete these records. This cannot be undone.'}
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDeleteTarget(null); setDeleteError('') }} disabled={deleting}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            startIcon={deleting ? <CircularProgress size={16} color="inherit" /> : <DeleteOutlineRoundedIcon />}
            onClick={() => void confirmDeleteRecord()}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : deleteConfirmed ? 'Delete permanently' : 'Continue'}
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={Boolean(notice)} autoHideDuration={3500} onClose={() => setNotice('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" variant="filled" onClose={() => setNotice('')}>{notice}</Alert>
      </Snackbar>
    </div>
  )
}

export default App
