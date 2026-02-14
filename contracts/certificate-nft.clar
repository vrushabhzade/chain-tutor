
;; ChainTutor Certificate NFT
(impl-trait 'SP2PABAF9FTAJYNFZH93XENAJ8FVY99RRM50D2JG9.nft-trait.nft-trait)

(define-non-fungible-token certificate uint)

;; Data Maps
(define-map certificate-metadata uint {
    student: principal,
    course-id: uint,
    completion-date: uint,
    uri: (string-ascii 256)
})

(define-data-var last-token-id uint u0)

;; Public functions

(define-public (mint-certificate (student principal) (course-id uint) (uri (string-ascii 256)))
    (let ((token-id (+ (var-get last-token-id) u1)))
        (try! (nft-mint? certificate token-id student))
        (map-set certificate-metadata token-id {
            student: student,
            course-id: course-id,
            completion-date: block-height,
            uri: uri
        })
        (var-set last-token-id token-id)
        (ok token-id)
    )
)

;; SIP-009 Standard
(define-read-only (get-last-token-id)
    (ok (var-get last-token-id))
)

(define-read-only (get-token-uri (token-id uint))
    (ok (get uri (map-get? certificate-metadata token-id)))
)

(define-read-only (get-owner (token-id uint))
    (ok (nft-get-owner? certificate token-id))
)

(define-public (transfer (token-id uint) (sender principal) (recipient principal))
    (err u500) ;; Soulbound - not transferable
)
